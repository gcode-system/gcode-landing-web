import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { css } from '@emotion/react';
import { toast } from 'react-toastify';
import dayjs from 'dayjs';
import { v4 as uuidv4 } from 'uuid';
import { ChevronLeft } from 'lucide-react';
import {
  collection,
  getDocs,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from 'firebase/storage';

import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';
import { ProgramRenewTypes } from '@/infrastructure/dtos/program_renew';
import { programEditorHtml, programName } from '@presentation/features/program/model';
import { BeatLoader } from 'react-spinners';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { firebaseDB, firebaseStorage } from 'initFirebase';
import { container } from '@presentation/assets/styles/common';

/**
 * ES5 타겟에서도 안전한 img src 추출 유틸
 */
const getImgSrcList = (html: string, regex: RegExp): string[] => {
  const result: string[] = [];
  let match: RegExpExecArray | null = null;

  while (true) {
    match = regex.exec(html);

    switch (true) {
      case match === null:
        return result;
      default:
        result.push(match[1]);
        break;
    }
  }
};

/**
 * Firebase downloadURL → storage path 추출
 */
const getFirebaseStoragePathFromUrl = (url: string): string | null => {
  const normalized = url.replace(/&amp;/g, '&');
  const match = normalized.match(/\/o\/(.*?)\?alt=media/);

  switch (true) {
    case !match:
      return null;
    default:
      return decodeURIComponent(match[1]);
  }
};

/**
 * HTML에서 Firebase 이미지들의 storage path 목록 추출
 */
const getFirebaseImagePathListFromHtml = (html: string): string[] => {
  const firebaseImgRegex =
    /<img[^>]+src="(https:\/\/firebasestorage\.googleapis\.com\/[^"]+)"[^>]*>/g;

  const urls = getImgSrcList(html, firebaseImgRegex);
  const paths: string[] = [];

  for (let i = 0; i < urls.length; i++) {
    const path = getFirebaseStoragePathFromUrl(urls[i]);
    switch (true) {
      case !!path:
        paths.push(path as string);
        break;
      default:
        break;
    }
  }

  return paths;
};

export function AdminProgramDetail({
  initialData,
}: {
  initialData: ProgramRenewTypes | null;
}): React.ReactNode {
  const router = useRouter();

  const [data] = useState<ProgramRenewTypes | null>(initialData);

  const initialHtml = useMemo<string>(() => {
    switch (true) {
      case !!data?.content:
        return programEditorHtml(data!);
      default:
        return data ? programEditorHtml(data) : '';
    }
  }, [data]);

  const [originalHtml, setOriginalHtml] = useState<string>(initialHtml);
  const [html, setHtml] = useState<string>(initialHtml);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const isDirty = useMemo<boolean>(() => {
    return originalHtml !== html || (!!data && programEditorHtml(data) !== (data.content || ""));
  }, [originalHtml, html, data]);

  if (!data) return <></>;

  /**
   * Firebase Storage 이미지 삭제 (path 기준)
   */
  const deleteFirebaseStorageImage = async (storagePath: string) => {
    try {
      const fileRef = ref(firebaseStorage, storagePath);
      await deleteObject(fileRef);
    } catch (error) {
      console.error('이미지 삭제 실패:', error);
    }
  };

  /**
   * Firebase Storage 이미지 업로드
   */
  const uploadImage = async (file: File, path: string): Promise<string> => {
    const storageRef = ref(firebaseStorage, path);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  /**
   * 저장 처리
   */
  const handleSave = async () => {
    switch (true) {
      case isSaving:
      case !isDirty:
        return;
      default:
        break;
    }

    setIsSaving(true);

    try {
      /**
       * 1. data:image → Firebase Storage 업로드 후 URL 치환
       */
      const imageRegex = /<img[^>]+src="([^"]+)"[^>]*>/g;
      const srcList = getImgSrcList(html, imageRegex);

      let updatedHtml = html;

      for (let i = 0; i < srcList.length; i++) {
        const src = srcList[i];

        switch (true) {
          case src.startsWith('data:image/'): {
            const res = await fetch(src);
            const blob = await res.blob();

            const file = new File([blob], `image-${i}.png`, {
              type: blob.type,
            });

            const uploadPath = `${CollectionEnum.PROGRAMS_RENEW}/${
              data.id
            }/${i}-${uuidv4()}`;
            const downloadURL = await uploadImage(file, uploadPath);

            // ES5-safe 전체 치환
            updatedHtml = updatedHtml.split(src).join(downloadURL);
            break;
          }
          default:
            break;
        }
      }

      /**
       * 2. 삭제된 Firebase 이미지 정리 (path 기준 비교)
       */
      const originalPaths = getFirebaseImagePathListFromHtml(originalHtml);
      const currentPaths = getFirebaseImagePathListFromHtml(updatedHtml);

      const currentSet = new Set(currentPaths);

      const deletedPaths = originalPaths.filter(
        (path) => !currentSet.has(path),
      );

      // 안전장치: 현재 문서 경로만 삭제
      const safePrefix = `${CollectionEnum.PROGRAMS_RENEW}/${data.id}/`;
      const safeDeletedPaths = deletedPaths.filter(
        (path) => path.indexOf(safePrefix) === 0,
      );

      /**
       * 3. Firestore 업데이트
       */
      const q = query(
        collection(firebaseDB, CollectionEnum.PROGRAMS_RENEW),
        where('id', '==', data.id),
      );
      const snapshot = await getDocs(q);
      const refDoc = snapshot.docs[0]?.ref;
      if (!refDoc) throw new Error('프로그램 문서를 찾을 수 없습니다.');

      await updateDoc(refDoc, {
        content: updatedHtml,
        updatedAt: dayjs().toISOString(),
      });

      // Never delete the original image before the Firestore update succeeds.
      await Promise.all(
        safeDeletedPaths.map((path) => deleteFirebaseStorageImage(path)),
      );

      /**
       * 4. 기준값 갱신
       */
      setOriginalHtml(updatedHtml);
      setHtml(updatedHtml);

      toast.success('상세페이지 내용이 수정되었습니다.');
      router.push('/admin/program');
    } catch (error) {
      toast.error('상세페이지 저장에 실패했습니다.');
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div css={container}>
      <div css={editorHeader}>
        <section>
          <Link href={`/admin/program`}>
            <ChevronLeft />
          </Link>
          <h1>{programName(data)}</h1>
        </section>

        <button type="button" onClick={handleSave} disabled={!isDirty || isSaving}>
          {isSaving ? <BeatLoader margin={2.2} size={5} color="#ffffff" /> : '저장하기'}
        </button>
      </div>

      <SimpleEditor contentClassName="detail-content" onUpdate={setHtml} initialContent={html} />
    </div>
  );
}

export const editorHeader = css`
  margin-bottom: 1.6rem;
  display: flex;
  justify-content: space-between;

  section {
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  h1 {
    font-weight: 500;
    font-size: max(2rem, 1.2vw);
  }

  button {
    padding: 0 2.4rem;
    height: 4rem;
    background: #2d5af0;
    font-size: max(1.5rem, 0.6vw);
    border-radius: 0.5rem;
    color: #ffffff;
  }
`;
