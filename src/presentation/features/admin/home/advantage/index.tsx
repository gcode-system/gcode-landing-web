import { css } from '@emotion/react';
import dayjs from 'dayjs';
import {
  addDoc,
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
import { useMemo, useState } from 'react';
import { BeatLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';
import { HomeAdvantageType } from '@infrastructure/dtos/home';
import { CollectionEnum } from '@infrastructure/enums/collections';
import {
  button,
  buttons,
  container,
  header,
  heightFixedButton,
  updateButton,
} from '@presentation/assets/styles/common';
import { palette } from '@presentation/assets/styles/palette';
import { firebaseDB, firebaseStorage } from 'initFirebase';
import { editorArea, helpText } from './styles';

const getImgSrcList = (html: string, regex: RegExp): string[] => {
  const result: string[] = [];
  let match: RegExpExecArray | null = null;

  while (true) {
    match = regex.exec(html);

    if (match === null) {
      return result;
    }

    result.push(match[1]);
  }
};

const getFirebaseStoragePathFromUrl = (url: string): string | null => {
  const normalized = url.replace(/&amp;/g, '&');
  const match = normalized.match(/\/o\/(.*?)\?alt=media/);

  if (!match) return null;
  return decodeURIComponent(match[1]);
};

const getFirebaseImagePathListFromHtml = (html: string): string[] => {
  const firebaseImgRegex =
    /<img[^>]+src="(https:\/\/firebasestorage\.googleapis\.com\/[^"]+)"[^>]*>/g;
  const urls = getImgSrcList(html, firebaseImgRegex);
  const paths: string[] = [];

  for (let i = 0; i < urls.length; i += 1) {
    const path = getFirebaseStoragePathFromUrl(urls[i]);
    if (path) paths.push(path);
  }

  return paths;
};

export function AdminAdvantage({
  initialData,
}: {
  initialData: HomeAdvantageType[];
}): React.ReactNode {
  const currentData = initialData[0] ?? null;
  const legacyImageUrl =
    currentData?.desktopImgUrl || currentData?.mobileImgUrl || '';
  const escapedLegacyImageUrl = legacyImageUrl
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;');
  const initialHtml =
    currentData?.content ??
    (escapedLegacyImageUrl
      ? `<p><img src="${escapedLegacyImageUrl}" alt="" /></p>`
      : '');

  const [data, setData] = useState<HomeAdvantageType | null>(currentData);
  const [originalHtml, setOriginalHtml] = useState<string>(initialHtml);
  const [html, setHtml] = useState<string>(initialHtml);
  const [editorKey, setEditorKey] = useState<number>(0);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const isDirty = useMemo(() => originalHtml !== html, [html, originalHtml]);
  const isLegacyMode = data?.content === undefined;

  const deleteFirebaseStorageImage = async (
    storagePath: string,
  ): Promise<void> => {
    try {
      await deleteObject(ref(firebaseStorage, storagePath));
    } catch (error) {
      console.error('이미지 삭제 실패:', error);
    }
  };

  const uploadImage = async (file: File, path: string): Promise<string> => {
    const storageRef = ref(firebaseStorage, path);
    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
  };

  const handleSave = async (): Promise<void> => {
    if (isSaving || !isDirty) return;

    setIsSaving(true);

    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        setTimeout(resolve, 0);
      });
    });

    try {
      const now = dayjs().toISOString();
      const advantageId = data?.id || uuidv4();
      const imageRegex = /<img[^>]+src="([^"]+)"[^>]*>/g;
      const srcList = getImgSrcList(html, imageRegex);
      let updatedHtml = html;

      // 에디터가 생성한 data:image를 Storage에 올린 뒤 실제 URL로 치환합니다.
      for (let i = 0; i < srcList.length; i += 1) {
        const src = srcList[i];

        if (!src.startsWith('data:image/')) continue;

        const response = await fetch(src);
        const blob = await response.blob();
        const file = new File([blob], `advantage-image-${i}`, {
          type: blob.type,
        });
        const uploadPath = `${CollectionEnum.HOME_ADVANTAGE}/${advantageId}/editor/${uuidv4()}`;
        const downloadURL = await uploadImage(file, uploadPath);

        updatedHtml = updatedHtml.split(src).join(downloadURL);
      }

      // 에디터에서 제거된 기존 Storage 이미지만 정리합니다.
      const originalPaths = getFirebaseImagePathListFromHtml(originalHtml);
      const currentPaths = getFirebaseImagePathListFromHtml(updatedHtml);
      const currentPathSet = new Set(currentPaths);
      const safePrefix = `${CollectionEnum.HOME_ADVANTAGE}/${advantageId}/editor/`;
      const deletedPaths = originalPaths.filter(
        (path) => path.indexOf(safePrefix) === 0 && !currentPathSet.has(path),
      );

      await Promise.all(
        deletedPaths.map((path) => deleteFirebaseStorageImage(path)),
      );

      if (data) {
        const q = query(
          collection(firebaseDB, CollectionEnum.HOME_ADVANTAGE),
          where('id', '==', data.id),
        );
        const snapshot = await getDocs(q);
        const targetDoc = snapshot.docs[0];

        if (!targetDoc) {
          throw new Error('홈 장점 데이터를 찾을 수 없습니다.');
        }

        await updateDoc(targetDoc.ref, {
          content: updatedHtml,
          updatedAt: now,
        });

        setData({
          ...data,
          content: updatedHtml,
          updatedAt: now,
        });
      } else {
        const newData: HomeAdvantageType = {
          id: advantageId,
          content: updatedHtml,
          desktopImgUrl: '',
          mobileImgUrl: '',
          createdAt: now,
          updatedAt: now,
        };

        await addDoc(
          collection(firebaseDB, CollectionEnum.HOME_ADVANTAGE),
          newData,
        );
        setData(newData);
      }

      setOriginalHtml(updatedHtml);
      setHtml(updatedHtml);
      setEditorKey((prev) => prev + 1);
      toast.success('홈 장점 영역이 수정되었습니다.');
    } catch (error) {
      console.error('[홈 장점 저장 실패]', error);
      toast.error('홈 장점 영역 수정 중 오류가 발생했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div css={container}>
      <div css={header}>
        <p css={helpText}>
          이미지 추가 버튼으로 여러 이미지를 넣거나 제목, 문단, 목록 등 원하는
          형태로 자유롭게 구성할 수 있습니다.
          {isLegacyMode && (
            <>
              <br />
              기존 데스크탑 이미지를 에디터의 시작 내용으로 표시하고 있습니다.
              저장하면 별도 PC/모바일 이미지 방식 대신 새 에디터 구성으로
              전환됩니다.
            </>
          )}
        </p>

        <div css={buttons}>
          <button
            type="button"
            onClick={handleSave}
            css={css`
              ${button};
              ${heightFixedButton};
              ${updateButton};
            `}
            disabled={!isDirty || isSaving}
          >
            {isSaving ? (
              <BeatLoader margin={2.2} size={5} color={palette.white} />
            ) : (
              <span>저장</span>
            )}
          </button>
        </div>
      </div>

      <div css={editorArea}>
        <SimpleEditor
          key={editorKey}
          onUpdate={setHtml}
          initialContent={html}
        />
      </div>
    </div>
  );
}
