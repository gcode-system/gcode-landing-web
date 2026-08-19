import { ChangeEvent, useMemo, useState } from 'react';
import { css } from '@emotion/react';
import dayjs from 'dayjs';
import { doc, setDoc } from 'firebase/firestore';
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from 'firebase/storage';
import { BeatLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';
import { firebaseDB, firebaseStorage } from 'initFirebase';
import { GreetingType } from '@infrastructure/dtos/greeting';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { palette } from '@presentation/assets/styles/palette';
import {
  button,
  buttons,
  container,
  header,
  heightFixedButton,
  updateButton,
} from '@presentation/assets/styles/common';
import {
  contentPanel,
  editorArea,
  editorDescription,
  editorLayout,
  field,
  helpText,
  imageGuide,
  imageInput,
  imagePanel,
  imagePanelHeader,
  imagePreview,
  imagePreviewEmpty,
  mobileImageSection,
  sectionLabel,
} from './styles';

type ImageTarget = 'desktop' | 'mobile';

export function AdminGreeting({
  initialData,
}: {
  initialData: GreetingType;
}): React.ReactNode {
  const [data, setData] = useState<GreetingType>(initialData);
  const [savedData, setSavedData] = useState<GreetingType>(initialData);
  const [desktopImageFile, setDesktopImageFile] = useState<File | null>(null);
  const [mobileImageFile, setMobileImageFile] = useState<File | null>(null);
  const [desktopPreviewUrl, setDesktopPreviewUrl] = useState<string>(
    initialData.desktopImgUrl,
  );
  const [mobilePreviewUrl, setMobilePreviewUrl] = useState<string>(
    initialData.mobileImgUrl,
  );
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const isChanged = useMemo(() => {
    return (
      JSON.stringify(data) !== JSON.stringify(savedData) ||
      !!desktopImageFile ||
      !!mobileImageFile
    );
  }, [data, desktopImageFile, mobileImageFile, savedData]);

  const resolvedMobilePreviewUrl = mobilePreviewUrl || desktopPreviewUrl;

  const replaceObjectPreview = (
    currentUrl: string,
    file: File,
    setter: (url: string) => void,
  ): void => {
    if (currentUrl.startsWith('blob:')) {
      URL.revokeObjectURL(currentUrl);
    }

    setter(URL.createObjectURL(file));
  };

  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>,
    target: ImageTarget,
  ): void => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('이미지 파일만 등록할 수 있습니다.');
      return;
    }

    if (target === 'desktop') {
      setDesktopImageFile(file);
      replaceObjectPreview(desktopPreviewUrl, file, setDesktopPreviewUrl);
      return;
    }

    setMobileImageFile(file);
    replaceObjectPreview(mobilePreviewUrl, file, setMobilePreviewUrl);
  };

  const uploadImage = async (
    file: File,
    target: ImageTarget,
  ): Promise<string> => {
    const fileExtension = file.name.split('.').pop() || 'jpg';
    const storageRef = ref(
      firebaseStorage,
      `${CollectionEnum.GREETINGS}/${target}/${Date.now()}.${fileExtension}`,
    );

    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
  };

  const deletePreviousImage = async (url: string): Promise<void> => {
    if (!url) return;

    try {
      await deleteObject(ref(firebaseStorage, url));
    } catch (_error) {
      // 외부 URL이거나 이미 삭제된 파일이면 저장 자체는 정상 처리합니다.
    }
  };

  const handleSave = async (): Promise<void> => {
    if (isSaving) return;

    if (!data.content.trim() || data.content === '<p></p>') {
      toast.error('대표인사말 내용을 입력해주세요.');
      return;
    }

    setIsSaving(true);

    try {
      const now = dayjs().toISOString();
      let desktopImgUrl = data.desktopImgUrl;
      let mobileImgUrl = data.mobileImgUrl;

      if (desktopImageFile) {
        desktopImgUrl = await uploadImage(desktopImageFile, 'desktop');
      }

      if (mobileImageFile) {
        mobileImgUrl = await uploadImage(mobileImageFile, 'mobile');
      }

      const saveData: GreetingType = {
        ...data,
        id: 'main',
        content: data.content,
        desktopImgUrl,
        mobileImgUrl,
        createdAt: data.createdAt || now,
        updatedAt: now,
      };

      await setDoc(doc(firebaseDB, CollectionEnum.GREETINGS, 'main'), saveData);

      const previousDesktopImgUrl = data.desktopImgUrl;
      const previousMobileImgUrl = data.mobileImgUrl;

      if (
        desktopImageFile &&
        previousDesktopImgUrl &&
        previousDesktopImgUrl !== desktopImgUrl &&
        previousDesktopImgUrl !== mobileImgUrl
      ) {
        await deletePreviousImage(previousDesktopImgUrl);
      }

      if (
        mobileImageFile &&
        previousMobileImgUrl &&
        previousMobileImgUrl !== mobileImgUrl &&
        previousMobileImgUrl !== desktopImgUrl
      ) {
        await deletePreviousImage(previousMobileImgUrl);
      }

      setData(saveData);
      setSavedData(saveData);
      setDesktopPreviewUrl(saveData.desktopImgUrl);
      setMobilePreviewUrl(saveData.mobileImgUrl);
      setDesktopImageFile(null);
      setMobileImageFile(null);
      toast.success('대표인사말 저장 완료.');
    } catch (error) {
      console.error('[대표인사말 저장 실패]', error);
      toast.error('대표인사말 저장에 실패했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div css={container}>
      <div css={header}>
        <div>
          <p css={helpText}>
            대표 이미지와 인사말 본문을 직접 수정할 수 있습니다.
          </p>
        </div>

        <div css={buttons}>
          <button
            type="button"
            onClick={handleSave}
            css={css`
              ${button};
              ${heightFixedButton};
              ${updateButton};
            `}
            disabled={!isChanged || isSaving}
          >
            {isSaving ? (
              <BeatLoader margin={2.2} size={5} color={palette.white} />
            ) : (
              <span>저장</span>
            )}
          </button>
        </div>
      </div>

      <div css={editorLayout}>
        <section css={imagePanel}>
          <div css={imagePanelHeader}>
            <div>
              <strong>데스크탑 대표 이미지</strong>
              <p>권장 비율 9:16 · 화면에서는 cover로 표시됩니다.</p>
            </div>

            <label css={imageInput} htmlFor="greeting-desktop-image">
              이미지 선택
            </label>
            <input
              id="greeting-desktop-image"
              type="file"
              accept="image/*"
              onChange={(event) => handleImageChange(event, 'desktop')}
              hidden
            />
          </div>

          {desktopPreviewUrl ? (
            <div css={imagePreview('portrait')}>
              <img src={desktopPreviewUrl} alt="데스크탑 대표 이미지 미리보기" />
            </div>
          ) : (
            <div css={imagePreviewEmpty('portrait')}>
              <span>9:16 대표 이미지를 등록해주세요.</span>
            </div>
          )}

          <div css={mobileImageSection}>
            <div css={imagePanelHeader}>
              <div>
                <strong>모바일 대표 이미지</strong>
                <p>권장 비율 16:9 · 미등록 시 데스크탑 이미지를 사용합니다.</p>
              </div>

              <label css={imageInput} htmlFor="greeting-mobile-image">
                이미지 선택
              </label>
              <input
                id="greeting-mobile-image"
                type="file"
                accept="image/*"
                onChange={(event) => handleImageChange(event, 'mobile')}
                hidden
              />
            </div>

            {resolvedMobilePreviewUrl ? (
              <div css={imagePreview('landscape')}>
                <img
                  src={resolvedMobilePreviewUrl}
                  alt="모바일 대표 이미지 미리보기"
                />
              </div>
            ) : (
              <div css={imagePreviewEmpty('landscape')}>
                <span>16:9 모바일 이미지를 등록해주세요.</span>
              </div>
            )}

            {!mobilePreviewUrl && desktopPreviewUrl && (
              <p css={imageGuide}>
                현재 모바일에서는 데스크탑 대표 이미지를 자동으로 사용합니다.
              </p>
            )}
          </div>
        </section>

        <section css={contentPanel}>
          <div css={field}>
            <span css={sectionLabel}>인사말 내용</span>
            <p css={editorDescription}>
              제목, 본문, 강조, 정렬, 목록 등을 자유롭게 편집할 수 있습니다.
            </p>
          </div>

          <div css={editorArea}>
            <SimpleEditor
              initialContent={data.content}
              onUpdate={(content) =>
                setData((prev) => ({ ...prev, content }))
              }
            />
          </div>
        </section>
      </div>
    </div>
  );
}
