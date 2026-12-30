import { industryAdminRequest, uploadIndustryImage } from '@/application/industry/adminClient';
import { css } from '@emotion/react';
import dayjs from 'dayjs';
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
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { BeatLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';
import { ProductRenewType } from '@infrastructure/dtos/product_renew';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { container } from '@presentation/assets/styles/common';
import { firebaseDB, firebaseStorage } from 'initFirebase';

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

export function AdminProductDetail({
  initialData,
  industry = false,
}: {
  industry?: boolean;
  initialData: ProductRenewType | null;
}): React.ReactNode {
  const router = useRouter();
  const adminPath = industry ? '/admin/industry' : '/admin/product';

  const [data] = useState<ProductRenewType | null>(initialData);

  const initialHtml = useMemo<string>(() => {
    switch (true) {
      case !!data?.content:
        return data.content as string;
      default:
        return '';
    }
  }, [data]);

  const [originalHtml, setOriginalHtml] = useState<string>(initialHtml);
  const [html, setHtml] = useState<string>(initialHtml);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const isDirty = useMemo<boolean>(() => {
    return originalHtml !== html;
  }, [originalHtml, html]);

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
    if (industry) return uploadIndustryImage(file);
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

    /**
     * 저장 로직이 시작되기 전에 spinner가 먼저 화면에 렌더링될 시간을 줌
     */
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        setTimeout(() => {
          resolve();
        }, 0);
      });
    });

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

            const uploadPath = `${CollectionEnum.PRODUCTS_RENEW}/${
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
      const safePrefix = `${CollectionEnum.PRODUCTS_RENEW}/${data.id}/`;
      const safeDeletedPaths = deletedPaths.filter(
        (path) => path.indexOf(safePrefix) === 0,
      );

      if (!industry) await Promise.all(safeDeletedPaths.map((path) => deleteFirebaseStorageImage(path)));

      /**
       * 3. Firestore 업데이트
       */
      if (industry) await industryAdminRequest({ action: 'content', entity: 'card', id: data.id, data: { content: updatedHtml } });
      else {
        const q = query(collection(firebaseDB, CollectionEnum.PRODUCTS_RENEW), where('id', '==', data.id));
        const snapshot = await getDocs(q);
        const refDoc = snapshot.docs[0].ref;
        await updateDoc(refDoc, { content: updatedHtml, updatedAt: dayjs().toISOString() });
      }

      /**
       * 4. 기준값 갱신
       */
      setOriginalHtml(updatedHtml);
      setHtml(updatedHtml);

      toast.success('상세페이지 내용이 수정되었습니다.');
      router.push(adminPath);
    } catch (error) {
      toast.error(industry && error instanceof Error ? error.message : '상세페이지 수정 중 오류가 발생했습니다.');
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div css={container}>
      <div css={editorHeader}>
        <section>
          <Link href={adminPath}>
            <ChevronLeft />
          </Link>
          <h1>{data.name}</h1>
        </section>

        <button
          type="button"
          onClick={handleSave}
          disabled={!isDirty || isSaving}
          data-saving={isSaving}
        >
          {isSaving ? (
            <BeatLoader margin={2.2} size={5} color="#ffffff" />
          ) : (
            '저장하기'
          )}
        </button>
      </div>

      {industry && <p>이미지는 PNG, JPEG, WebP, GIF (한 장당 3MB 이하)를 사용해주세요.</p>}
      <SimpleEditor contentClassName="detail-content" onUpdate={setHtml} initialContent={html} imageMaxSize={industry ? 3 * 1024 * 1024 : undefined} imageAccept={industry ? "image/png,image/jpeg,image/webp,image/gif" : undefined} />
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
    min-width: 10rem;
    height: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #2d5af0;
    font-size: max(1.5rem, 0.6vw);
    border-radius: 0.5rem;
    color: #ffffff;

    &:disabled {
      background: #eeeeee;
      cursor: not-allowed;
    }

    &:disabled[data-saving='true'] {
      background: #2d5af0;
      cursor: wait;
    }
  }
`;
