'use client';

import { ChangeEvent, useState } from 'react';
import dayjs from 'dayjs';
import {
  collection,
  getDocs,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { firebaseDB, firebaseStorage } from 'initFirebase';
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from 'firebase/storage';
import { toast } from 'react-toastify';
import { BeatLoader } from 'react-spinners';
import { css } from '@emotion/react';
import { HomeAdvantageType } from '@infrastructure/dtos/home';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { Grid } from '@presentation/components/grid';
import { Hr } from '@presentation/components/hr';
import { palette } from '@presentation/assets/styles/palette';
import {
  bigSizeLabel,
  button,
  buttons,
  container,
  form,
  header,
  heightFixedButton,
  hiddenInput,
  item,
  items,
  label,
  table,
  th,
  updateButton,
} from '@presentation/assets/styles/common';

const tableTemplate = 'minmax(16rem, 1fr) minmax(16rem, 1fr)';

export function AdminAdvantage({
  initialData,
}: {
  initialData: HomeAdvantageType[];
}): React.ReactNode {
  const [data, setData] = useState<HomeAdvantageType[]>(initialData);
  const [changedDesktopImage, setChangedDesktopImage] = useState<File | null>(
    null,
  );
  const [changedMobileImage, setChangedMobileImage] = useState<File | null>(
    null,
  );
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  const handleThumbnailChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setChangedDesktopImage(file);
    }
  };

  const handleImgChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setChangedMobileImage(file);
    }
  };

  const imageUpdateAndGetUrl = async (file: File) => {
    const fileExtension = file.name.split('.').pop();
    const storageRef = ref(
      firebaseStorage,
      `${CollectionEnum.HOME_ADVANTAGE}/${Date.now()}.${fileExtension}`,
    );
    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
  };

  const deleteImage = async (filePath: string) => {
    const imageRef = ref(firebaseStorage, filePath);
    try {
      await deleteObject(imageRef);
    } catch (_error) {
      console.error('이미지 삭제 실패', _error);
    }
  };

  const handleUpdateClick = async () => {
    if (isUpdating || (!changedDesktopImage && !changedMobileImage)) return;

    setIsUpdating(true);

    const current = data[0];
    const id = current.id;

    try {
      const q = query(
        collection(firebaseDB, CollectionEnum.HOME_ADVANTAGE),
        where('id', '==', id),
      );
      const snapshot = await getDocs(q);
      const ref = snapshot.docs[0].ref;

      // 데스크탑 이미지 변경 처리
      if (changedDesktopImage) {
        if (current.desktopImgUrl) {
          await deleteImage(current.desktopImgUrl);
        }
        const newUrl = await imageUpdateAndGetUrl(changedDesktopImage);

        await updateDoc(ref, {
          desktopImgUrl: newUrl,
          updatedAt: dayjs().toISOString(),
        });

        setData((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, desktopImgUrl: newUrl } : item,
          ),
        );
      }

      // 모바일 이미지 변경 처리
      if (changedMobileImage) {
        if (current.mobileImgUrl) {
          await deleteImage(current.mobileImgUrl);
        }
        const newUrl = await imageUpdateAndGetUrl(changedMobileImage);

        await updateDoc(ref, {
          mobileImgUrl: newUrl,
          updatedAt: dayjs().toISOString(),
        });

        setData((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, mobileImgUrl: newUrl } : item,
          ),
        );
      }

      toast.success('이미지가 성공적으로 수정되었습니다.');
    } catch (error) {
      toast.error('이미지 수정 중 오류가 발생했습니다.');
      console.error(error);
    }

    setChangedDesktopImage(null);
    setChangedMobileImage(null);
    setIsUpdating(false);
  };

  return (
    <div css={container}>
      <div css={header}>
        <form css={form}></form>
        <div css={buttons}>
          <button
            onClick={handleUpdateClick}
            css={css`
              ${button};
              ${heightFixedButton}
              ${updateButton};
            `}
            disabled={!changedDesktopImage && !changedMobileImage}
          >
            {isUpdating ? (
              <BeatLoader margin={2.2} size={5} color={palette.white} />
            ) : (
              <span>수정</span>
            )}
          </button>
        </div>
      </div>

      <Hr />

      <div css={table}>
        <div css={th}>
          <Grid template={tableTemplate}>
            <span>데스크탑 이미지</span>
            <span>모바일 이미지</span>
          </Grid>
        </div>

        <ul css={items}>
          <li key={data[0].id} css={item}>
            <Grid template={tableTemplate}>
              <label
                htmlFor={`thumbnail-image`}
                css={css`
                  ${label};
                  ${bigSizeLabel}
                `}
                style={{
                  background: `${
                    changedDesktopImage
                      ? `url(${URL.createObjectURL(changedDesktopImage)})`
                      : data[0].desktopImgUrl
                        ? `url(${data[0].desktopImgUrl})`
                        : '#EEEEEE'
                  } no-repeat center center/contain`,
                }}
              />
              <input
                id="thumbnail-image"
                type="file"
                onChange={handleThumbnailChange}
                css={hiddenInput}
              />

              <label
                htmlFor={`banner-image`}
                css={css`
                  ${label};
                  ${bigSizeLabel}
                `}
                style={{
                  background: `${
                    changedMobileImage
                      ? `url(${URL.createObjectURL(changedMobileImage)})`
                      : data[0].mobileImgUrl
                        ? `url(${data[0].mobileImgUrl})`
                        : '#EEEEEE'
                  } no-repeat center center/contain`,
                }}
              />
              <input
                id="banner-image"
                type="file"
                onChange={handleImgChange}
                css={hiddenInput}
              />
            </Grid>
          </li>
        </ul>
      </div>
    </div>
  );
}
