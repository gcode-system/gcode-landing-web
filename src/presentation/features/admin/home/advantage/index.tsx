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
  editorDescription,
  editorGrid,
  editorHeader,
  editorPanel,
  helpText,
} from './styles';

type EditorTarget =
  | 'desktop-before-review'
  | 'desktop-after-review'
  | 'mobile-before-review'
  | 'mobile-after-review';

type EditorContents = {
  desktopBeforeReview: string;
  desktopAfterReview: string;
  mobileBeforeReview: string;
  mobileAfterReview: string;
};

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

const hasSplitEditorFields = (data: HomeAdvantageType): boolean =>
  data.desktopContentBeforeReview !== undefined ||
  data.desktopContentAfterReview !== undefined ||
  data.mobileContentBeforeReview !== undefined ||
  data.mobileContentAfterReview !== undefined;

const getInitialEditorContents = (
  data: HomeAdvantageType | null,
): EditorContents => {
  if (!data) {
    return {
      desktopBeforeReview: '',
      desktopAfterReview: '',
      mobileBeforeReview: '',
      mobileAfterReview: '',
    };
  }

  if (hasSplitEditorFields(data)) {
    return {
      desktopBeforeReview: data.desktopContentBeforeReview ?? '',
      desktopAfterReview: data.desktopContentAfterReview ?? '',
      mobileBeforeReview: data.mobileContentBeforeReview ?? '',
      mobileAfterReview: data.mobileContentAfterReview ?? '',
    };
  }

  if (data.desktopContent !== undefined || data.mobileContent !== undefined) {
    return {
      desktopBeforeReview: data.desktopContent ?? '',
      desktopAfterReview: '',
      mobileBeforeReview: data.mobileContent ?? '',
      mobileAfterReview: '',
    };
  }

  if (data.content !== undefined) {
    return {
      desktopBeforeReview: data.content,
      desktopAfterReview: '',
      mobileBeforeReview: data.content,
      mobileAfterReview: '',
    };
  }

  return {
    desktopBeforeReview: getLegacyImageHtml(
      data.desktopImgUrl || data.mobileImgUrl,
    ),
    desktopAfterReview: '',
    mobileBeforeReview: getLegacyImageHtml(
      data.mobileImgUrl || data.desktopImgUrl,
    ),
    mobileAfterReview: '',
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
  const [originalContents, setOriginalContents] =
    useState<EditorContents>(initialContents);
  const [desktopBeforeReviewHtml, setDesktopBeforeReviewHtml] =
    useState<string>(initialContents.desktopBeforeReview);
  const [desktopAfterReviewHtml, setDesktopAfterReviewHtml] = useState<string>(
    initialContents.desktopAfterReview,
  );
  const [mobileBeforeReviewHtml, setMobileBeforeReviewHtml] = useState<string>(
    initialContents.mobileBeforeReview,
  );
  const [mobileAfterReviewHtml, setMobileAfterReviewHtml] = useState<string>(
    initialContents.mobileAfterReview,
  );
  const [editorKey, setEditorKey] = useState<number>(0);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const currentContents = useMemo<EditorContents>(
    () => ({
      desktopBeforeReview: desktopBeforeReviewHtml,
      desktopAfterReview: desktopAfterReviewHtml,
      mobileBeforeReview: mobileBeforeReviewHtml,
      mobileAfterReview: mobileAfterReviewHtml,
    }),
    [
      desktopAfterReviewHtml,
      desktopBeforeReviewHtml,
      mobileAfterReviewHtml,
      mobileBeforeReviewHtml,
    ],
  );

  const isDirty = useMemo(
    () =>
      originalContents.desktopBeforeReview !==
        currentContents.desktopBeforeReview ||
      originalContents.desktopAfterReview !== currentContents.desktopAfterReview ||
      originalContents.mobileBeforeReview !== currentContents.mobileBeforeReview ||
      originalContents.mobileAfterReview !== currentContents.mobileAfterReview,
    [currentContents, originalContents],
  );

  const isLegacyMode = data !== null && !hasSplitEditorFields(data);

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
      const [
        updatedDesktopBeforeReviewHtml,
        updatedDesktopAfterReviewHtml,
        updatedMobileBeforeReviewHtml,
        updatedMobileAfterReviewHtml,
      ] = await Promise.all([
        uploadEditorImages(
          desktopBeforeReviewHtml,
          advantageId,
          'desktop-before-review',
        ),
        uploadEditorImages(
          desktopAfterReviewHtml,
          advantageId,
          'desktop-after-review',
        ),
        uploadEditorImages(
          mobileBeforeReviewHtml,
          advantageId,
          'mobile-before-review',
        ),
        uploadEditorImages(
          mobileAfterReviewHtml,
          advantageId,
          'mobile-after-review',
        ),
      ]);

      const updatedContents: EditorContents = {
        desktopBeforeReview: updatedDesktopBeforeReviewHtml,
        desktopAfterReview: updatedDesktopAfterReviewHtml,
        mobileBeforeReview: updatedMobileBeforeReviewHtml,
        mobileAfterReview: updatedMobileAfterReviewHtml,
      };

      // 네 에디터 전체를 기준으로 실제로 제거된 기존 Storage 이미지만 정리합니다.
      const originalPaths = Object.values(originalContents).flatMap((html) =>
        getFirebaseImagePathListFromHtml(html),
      );
      const currentPaths = Object.values(updatedContents).flatMap((html) =>
        getFirebaseImagePathListFromHtml(html),
      );
      const currentPathSet = new Set(currentPaths);
      const safePrefix = `${CollectionEnum.HOME_ADVANTAGE}/${advantageId}/editor/`;
      const deletedPaths = Array.from(new Set(originalPaths)).filter(
        (path) => path.indexOf(safePrefix) === 0 && !currentPathSet.has(path),
      );

      await Promise.all(
        deletedPaths.map((path) => deleteFirebaseStorageImage(path)),
      );

      const contentFields = {
        desktopContentBeforeReview: updatedDesktopBeforeReviewHtml,
        desktopContentAfterReview: updatedDesktopAfterReviewHtml,
        mobileContentBeforeReview: updatedMobileBeforeReviewHtml,
        mobileContentAfterReview: updatedMobileAfterReviewHtml,
      };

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
          ...contentFields,
          updatedAt: now,
        });

        setData({
          ...data,
          ...contentFields,
          updatedAt: now,
        });
      } else {
        const newData: HomeAdvantageType = {
          id: advantageId,
          ...contentFields,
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

      setOriginalContents(updatedContents);
      setDesktopBeforeReviewHtml(updatedDesktopBeforeReviewHtml);
      setDesktopAfterReviewHtml(updatedDesktopAfterReviewHtml);
      setMobileBeforeReviewHtml(updatedMobileBeforeReviewHtml);
      setMobileAfterReviewHtml(updatedMobileAfterReviewHtml);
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
          데스크탑과 모바일 콘텐츠를 각각 리뷰 위/아래 두 영역으로 나눠
          편집할 수 있습니다.
          {isLegacyMode && (
            <>
              <br />
              기존 콘텐츠는 각 기기의 &apos;리뷰 위&apos; 에디터에
              불러왔습니다. 리뷰 아래에 표시할 내용을 두 번째 에디터로 옮긴 뒤
              저장해주세요.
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
            <strong>데스크탑 · 리뷰 위</strong>
            <p css={editorDescription}>리뷰 영역보다 먼저 노출됩니다.</p>
          </div>
          <div css={editorArea}>
            <SimpleEditor
              key={`desktop-before-review-${editorKey}`}
              onUpdate={setDesktopBeforeReviewHtml}
              initialContent={desktopBeforeReviewHtml}
            />
          </div>
        </section>

        <section css={editorPanel}>
          <div css={editorHeader}>
            <strong>데스크탑 · 리뷰 아래</strong>
            <p css={editorDescription}>리뷰 영역 다음에 노출됩니다.</p>
          </div>
          <div css={editorArea}>
            <SimpleEditor
              key={`desktop-after-review-${editorKey}`}
              onUpdate={setDesktopAfterReviewHtml}
              initialContent={desktopAfterReviewHtml}
            />
          </div>
        </section>

        <section css={editorPanel}>
          <div css={editorHeader}>
            <strong>모바일 · 리뷰 위</strong>
            <p css={editorDescription}>리뷰 영역보다 먼저 노출됩니다.</p>
          </div>
          <div css={editorArea}>
            <SimpleEditor
              key={`mobile-before-review-${editorKey}`}
              onUpdate={setMobileBeforeReviewHtml}
              initialContent={mobileBeforeReviewHtml}
            />
          </div>
        </section>

        <section css={editorPanel}>
          <div css={editorHeader}>
            <strong>모바일 · 리뷰 아래</strong>
            <p css={editorDescription}>리뷰 영역 다음에 노출됩니다.</p>
          </div>
          <div css={editorArea}>
            <SimpleEditor
              key={`mobile-after-review-${editorKey}`}
              onUpdate={setMobileAfterReviewHtml}
              initialContent={mobileAfterReviewHtml}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
