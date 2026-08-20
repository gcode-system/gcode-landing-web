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
import {
  editorArea,
  editorGrid,
  editorHeader,
  editorPanel,
  helpText,
} from './styles';

type EditorTarget = 'desktop' | 'mobile';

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

const escapeHtmlAttribute = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const getLegacyImageHtml = (url?: string): string => {
  if (!url) return '';
  return `<p><img src="${escapeHtmlAttribute(url)}" alt="" /></p>`;
};

const getInitialEditorContents = (
  data: HomeAdvantageType | null,
): { desktop: string; mobile: string } => {
  if (!data) {
    return { desktop: '', mobile: '' };
  }

  if (data.desktopContent !== undefined || data.mobileContent !== undefined) {
    return {
      desktop: data.desktopContent ?? '',
      mobile: data.mobileContent ?? '',
    };
  }

  if (data.content !== undefined) {
    return {
      desktop: data.content,
      mobile: data.content,
    };
  }

  return {
    desktop: getLegacyImageHtml(data.desktopImgUrl || data.mobileImgUrl),
    mobile: getLegacyImageHtml(data.mobileImgUrl || data.desktopImgUrl),
  };
};

export function AdminAdvantage({
  initialData,
}: {
  initialData: HomeAdvantageType[];
}): React.ReactNode {
  const currentData = initialData[0] ?? null;
  const initialContents = getInitialEditorContents(currentData);

  const [data, setData] = useState<HomeAdvantageType | null>(currentData);
  const [originalDesktopHtml, setOriginalDesktopHtml] = useState<string>(
    initialContents.desktop,
  );
  const [originalMobileHtml, setOriginalMobileHtml] = useState<string>(
    initialContents.mobile,
  );
  const [desktopHtml, setDesktopHtml] = useState<string>(
    initialContents.desktop,
  );
  const [mobileHtml, setMobileHtml] = useState<string>(initialContents.mobile);
  const [editorKey, setEditorKey] = useState<number>(0);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const isDirty = useMemo(
    () =>
      originalDesktopHtml !== desktopHtml || originalMobileHtml !== mobileHtml,
    [desktopHtml, mobileHtml, originalDesktopHtml, originalMobileHtml],
  );
  const isLegacyMode =
    data !== null &&
    data.desktopContent === undefined &&
    data.mobileContent === undefined;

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

  const uploadEditorImages = async (
    html: string,
    advantageId: string,
    target: EditorTarget,
  ): Promise<string> => {
    const imageRegex = /<img[^>]+src="([^"]+)"[^>]*>/g;
    const srcList = getImgSrcList(html, imageRegex);
    let updatedHtml = html;

    for (let i = 0; i < srcList.length; i += 1) {
      const src = srcList[i];

      if (!src.startsWith('data:image/')) continue;

      const response = await fetch(src);
      const blob = await response.blob();
      const file = new File([blob], `advantage-${target}-image-${i}`, {
        type: blob.type,
      });
      const uploadPath = `${CollectionEnum.HOME_ADVANTAGE}/${advantageId}/editor/${target}/${uuidv4()}`;
      const downloadURL = await uploadImage(file, uploadPath);

      updatedHtml = updatedHtml.split(src).join(downloadURL);
    }

    return updatedHtml;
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
      const [updatedDesktopHtml, updatedMobileHtml] = await Promise.all([
        uploadEditorImages(desktopHtml, advantageId, 'desktop'),
        uploadEditorImages(mobileHtml, advantageId, 'mobile'),
      ]);

      // 양쪽 에디터 모두에서 제거된 기존 Storage 이미지만 정리합니다.
      const originalPaths = [
        ...getFirebaseImagePathListFromHtml(originalDesktopHtml),
        ...getFirebaseImagePathListFromHtml(originalMobileHtml),
      ];
      const currentPaths = [
        ...getFirebaseImagePathListFromHtml(updatedDesktopHtml),
        ...getFirebaseImagePathListFromHtml(updatedMobileHtml),
      ];
      const currentPathSet = new Set(currentPaths);
      const safePrefix = `${CollectionEnum.HOME_ADVANTAGE}/${advantageId}/editor/`;
      const deletedPaths = Array.from(new Set(originalPaths)).filter(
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
          throw new Error('메인페이지 혜택 데이터를 찾을 수 없습니다.');
        }

        await updateDoc(targetDoc.ref, {
          desktopContent: updatedDesktopHtml,
          mobileContent: updatedMobileHtml,
          updatedAt: now,
        });

        setData({
          ...data,
          desktopContent: updatedDesktopHtml,
          mobileContent: updatedMobileHtml,
          updatedAt: now,
        });
      } else {
        const newData: HomeAdvantageType = {
          id: advantageId,
          desktopContent: updatedDesktopHtml,
          mobileContent: updatedMobileHtml,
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

      setOriginalDesktopHtml(updatedDesktopHtml);
      setOriginalMobileHtml(updatedMobileHtml);
      setDesktopHtml(updatedDesktopHtml);
      setMobileHtml(updatedMobileHtml);
      setEditorKey((prev) => prev + 1);
      toast.success('메인페이지 혜택 영역이 수정되었습니다.');
    } catch (error) {
      console.error('[메인페이지 혜택 저장 실패]', error);
      toast.error('메인페이지 혜택 영역 수정 중 오류가 발생했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div css={container}>
      <div css={header}>
        <p css={helpText}>
          데스크탑과 모바일에서 보여줄 내용을 각각 편집할 수 있습니다.
          {isLegacyMode && (
            <>
              <br />
              기존 콘텐츠는 두 에디터의 시작 내용으로 불러왔습니다. 저장하면
              데스크탑/모바일 개별 콘텐츠 방식으로 전환됩니다.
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

      <div css={editorGrid}>
        <section css={editorPanel}>
          <div css={editorHeader}>
            <strong>데스크탑</strong>
          </div>
          <div css={editorArea}>
            <SimpleEditor
              key={`desktop-${editorKey}`}
              onUpdate={setDesktopHtml}
              initialContent={desktopHtml}
            />
          </div>
        </section>

        <section css={editorPanel}>
          <div css={editorHeader}>
            <strong>모바일</strong>
          </div>
          <div css={editorArea}>
            <SimpleEditor
              key={`mobile-${editorKey}`}
              onUpdate={setMobileHtml}
              initialContent={mobileHtml}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
