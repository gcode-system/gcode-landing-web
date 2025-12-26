import { ChangeEvent, useState } from 'react';
import isEqual from 'lodash/isEqual';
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
import { IntroductionType } from '@infrastructure/dtos/introduction';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { Grid } from '@presentation/components/grid';
import { Hr } from '@presentation/components/hr';
import { palette } from '@presentation/assets/styles/palette';
import {
  activeItem,
  alignLeftInput,
  alignLeftLabel,
  button,
  buttons,
  checkbox,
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

const itemsPerPage: number = 10;
const tableTemplate =
  '2.2rem 2.8rem 6rem minmax(16rem, 1fr) minmax(16rem, 1fr) minmax(16rem, 1fr) minmax(16rem, 1fr) minmax(16rem, 1fr) 4rem';

export function AdminIntroduction({
  initialData,
}: {
  initialData: IntroductionType[];
}): React.ReactNode {
  const [data, setData] = useState<IntroductionType[]>(initialData);
  const [changedData, setChangedData] = useState<
    Record<string, IntroductionType>
  >({});
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [changedImages, setChangedImages] = useState<Record<string, File>>({});
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  const visibleData = data.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage,
  );

  const confirmAction = (message: string): boolean => {
    return window.confirm(message);
  };

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement>,
    id: string,
  ) => {
    const { name, value } = event.target;
    const originalItem = data.find((d) => d.id === id);

    let updatedValue: any = value;
    if (name === 'order') {
      updatedValue = Number(value);
    }

    const currentData = changedData[id] || originalItem;
    const updatedData = { ...currentData, [name]: updatedValue };

    if (isEqual(updatedData, originalItem)) {
      const newChangedData = { ...changedData };
      delete newChangedData[id];
      setChangedData(newChangedData);
    } else {
      setChangedData((prev) => ({
        ...prev,
        [id]: updatedData,
      }));
    }
  };

  const updateDocument = async (id: string, newData: IntroductionType) => {
    try {
      const q = query(
        collection(firebaseDB, CollectionEnum.INTRODUCTIOS),
        where('id', '==', id),
      );
      const querySnapshot = await getDocs(q);
      const dataRef = querySnapshot.docs[0];

      const updatedData = {
        ...newData,
        updatedAt: dayjs().toISOString(),
      };

      await updateDoc(dataRef.ref, updatedData);

      setData((prevData) =>
        prevData
          .map((item) => (item.id === id ? { ...item, ...updatedData } : item))
          .sort((a, b) => a.order - b.order),
      );
    } catch (_error) {
      toast.error('문서 업데이트에 실패했습니다.');
    }
  };

  const deleteImage = async (filePath: string) => {
    const imageRef = ref(firebaseStorage, filePath);
    try {
      await deleteObject(imageRef);
    } catch (_error) {}
  };

  const handleUpdateClick = async () => {
    if (isUpdating) return;

    if (
      checkedItems.length > 0 &&
      !confirmAction('선택하신 리스트가 초기화됩니다.\n계속하시겠습니까?')
    ) {
      return;
    }

    setIsUpdating(true);

    const totalCount = Object.keys(changedData).length;
    let successCount = 0;
    let failedCount = 0;

    for (const [id, itemData] of Object.entries(changedData)) {
      try {
        const index = data.findIndex((d) => d.id === id);

        if (changedImages[id]) {
          if (data[index].imgUrl) {
            await deleteImage(data[index].imgUrl);
          }

          const imageUrl = await imageUpdateAndGetUrl(changedImages[id]);
          itemData.imgUrl = imageUrl;

          setChangedImages((prev) => {
            const newChangedImages = { ...prev };
            delete newChangedImages[id];
            return newChangedImages;
          });
        }

        await updateDocument(id, itemData);
        successCount++;

        setChangedData((prevData) => {
          const newData = { ...prevData };
          if (changedImages[id]) {
            newData[id].imgUrl = itemData.imgUrl;
          }
          delete newData[id];
          return newData;
        });
      } catch (error) {
        failedCount++;
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    }

    setCheckedItems([]);

    if (successCount > 0) {
      toast.success(`${totalCount}개 중 ${successCount}개 수정 완료.`);
    }

    setIsUpdating(false);
  };

  const handleCheckboxChange = (id: string, isChecked: boolean) => {
    setCheckedItems((prevSelectedItems) => {
      if (isChecked) {
        return [...prevSelectedItems, id];
      } else {
        return prevSelectedItems.filter((itemId) => itemId !== id);
      }
    });
  };

  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>,
    id: string,
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setChangedImages((prev) => ({ ...prev, [id]: file }));
      setChangedData((prev) => ({
        ...prev,
        [id]: { ...prev[id], imgUrl: imageUrl },
      }));
    }
  };

  const imageUpdateAndGetUrl = async (file: File) => {
    const fileExtension = file.name.split('.').pop();
    const storageRef = ref(
      firebaseStorage,
      `${CollectionEnum.INTRODUCTIOS}/${Date.now()}.${fileExtension}`,
    );
    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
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
            disabled={Object.keys(changedData).length === 0}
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
            <span></span>
            <span></span>
            <span>이미지</span>
            <span css={alignLeftLabel}>메인제목</span>
            <span css={alignLeftLabel}>서브제목_1</span>
            <span css={alignLeftLabel}>서브제목_2</span>
            <span css={alignLeftLabel}>설명_1</span>
            <span css={alignLeftLabel}>설명_2</span>
            <span>순서</span>
          </Grid>
        </div>

        <ul css={items}>
          {visibleData.map((data, index) => (
            <li
              key={data.createdAt}
              css={css`
                ${item};
                ${changedData[data.id] ? activeItem : ''}
              `}
            >
              <Grid template={tableTemplate}>
                <input
                  type="checkbox"
                  checked={checkedItems.includes(data.id)}
                  onChange={(event) =>
                    handleCheckboxChange(data.id, event.target.checked)
                  }
                  css={checkbox}
                />

                <span>{currentPage * itemsPerPage + index + 1}.</span>

                <label
                  htmlFor={`banner-image-${data.id}`}
                  css={label}
                  style={{
                    background: `${
                      changedData[data.id]?.imgUrl || data.imgUrl
                        ? `url(${
                            changedData[data.id]?.imgUrl || data.imgUrl
                          }) no-repeat center center/contain`
                        : '#EEEEEE'
                    }`,
                  }}
                />

                <input
                  id={`banner-image-${data.id}`}
                  type="file"
                  onChange={(event) => handleImageChange(event, data.id)}
                  css={hiddenInput}
                />

                <input
                  type="text"
                  name="title"
                  defaultValue={data.title}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="subTitle_1"
                  defaultValue={data.subTitle_1}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="subTitle_2"
                  defaultValue={data.subTitle_2}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="desc_1"
                  defaultValue={data.desc_1}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="desc_2"
                  defaultValue={data.desc_2}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="number"
                  name="order"
                  defaultValue={data.order}
                  onChange={(event) => handleInputChange(event, data.id)}
                />
              </Grid>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
