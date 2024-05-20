import { ChangeEvent, useEffect, useState } from 'react';
import isEqual from 'lodash/isEqual';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';
import {
  addDoc,
  collection,
  deleteDoc,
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
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { BeatLoader } from 'react-spinners';
import { css } from '@emotion/react';
import { ProductType } from '@infrastructure/dtos/product';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { Grid } from '@presentation/components/grid';
import { Hr } from '@presentation/components/hr';
import Pagination from '@presentation/components/pagenation';
import { palette } from '@presentation/assets/styles/palette';
import {
  activeItem,
  alignCenterInput,
  alignLeftInput,
  alignLeftLabel,
  button,
  buttons,
  checkbox,
  container,
  createButton,
  deleteButton,
  form,
  header,
  hiddenInput,
  item,
  items,
  label,
  table,
  th,
  updateButton,
} from '@presentation/assets/styles/common';

const itemsPerPage: number = 10;
const headerTemplate =
  '6rem 6rem 8rem minmax(16rem, 1fr) minmax(16rem, 1fr) 5.2rem auto';
const tableTemplate =
  '2.2rem 2.8rem 6rem 6rem 8rem minmax(16rem, 1fr) minmax(16rem, 1fr) 4rem';

export function AdminProduct({
  initialData,
}: {
  initialData: ProductType[];
}): React.ReactNode {
  const [data, setData] = useState<ProductType[]>(initialData);
  const [changedData, setChangedData] = useState<Record<string, ProductType>>(
    {}
  );
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [changedImages, setChangedImages] = useState<Record<string, File>>({});
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [newBannerImage, setNewBannerImage] = useState<File | null>(null);

  const [changedThumbnails, setChangedThumbnails] = useState<
    Record<string, File>
  >({});
  const [newThumbnailImage, setNewThumbnailImage] = useState<File | null>(null);

  const { register, reset, handleSubmit, setFocus, watch } =
    useForm<ProductType>();
  const watchedFields = watch();

  const isFormFilled = () => {
    return (
      newThumbnailImage &&
      newBannerImage &&
      watchedFields.type &&
      watchedFields.name &&
      watchedFields.desc &&
      watchedFields.order
    );
  };

  const handlePaginationChange = (event: { selected: number }) => {
    setCurrentPage(event.selected);
    setChangedData({});
    setCheckedItems([]);
  };

  const visibleData = data.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const confirmAction = (message: string): boolean => {
    return window.confirm(message);
  };

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement>,
    id: string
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

  const updateDocument = async (id: string, newData: ProductType) => {
    try {
      const q = query(
        collection(firebaseDB, CollectionEnum.PRODUCTS),
        where('id', '==', id)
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
          .sort((a, b) => a.order - b.order)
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

        // 썸네일 업데이트
        if (changedThumbnails[id]) {
          if (data[index].thumbnailUrl) {
            await deleteImage(data[index].thumbnailUrl);
          }

          const thumbnailUrl = await imageUpdateAndGetUrl(
            changedThumbnails[id]
          );
          itemData.thumbnailUrl = thumbnailUrl;

          setChangedThumbnails((prev) => {
            const newChangedThumbnails = { ...prev };
            delete newChangedThumbnails[id];
            return newChangedThumbnails;
          });
        }

        // 이미지 업데이트
        if (changedImages[id]) {
          if (data[index].imgUrl) {
            await deleteImage(data[index].imgUrl);
          }

          const imgUrl = await imageUpdateAndGetUrl(changedImages[id]);
          itemData.imgUrl = imgUrl;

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
          if (changedThumbnails[id]) {
            newData[id].thumbnailUrl = itemData.thumbnailUrl;
          }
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

  const handleDeleteClick = async () => {
    if (isDeleting) return;

    const confirmation = window.confirm('선택하신 데이터를 지우시겠습니까?');
    if (!confirmation) return;

    setIsDeleting(true);

    try {
      for (const id of checkedItems) {
        const selectedData = data.find((item) => item.id === id);
        if (selectedData) {
          // 썸네일 이미지 삭제
          if (selectedData.thumbnailUrl) {
            await deleteImage(selectedData.thumbnailUrl);
          }
          // 메인 이미지 삭제
          if (selectedData.imgUrl) {
            await deleteImage(selectedData.imgUrl);
          }
        }

        const q = query(
          collection(firebaseDB, CollectionEnum.PRODUCTS),
          where('id', '==', selectedData?.id)
        );
        const querySnapshot = await getDocs(q);
        const dataRef = querySnapshot.docs[0];
        await deleteDoc(dataRef.ref);
      }

      const newData = data.filter((item) => !checkedItems.includes(item.id));
      setData(newData);

      const newTotalPages = Math.ceil(newData.length / itemsPerPage);
      if (currentPage >= newTotalPages) {
        setCurrentPage(newTotalPages - 1);
      }

      setCheckedItems([]);
      toast.success('데이터 삭제 완료.');
    } catch (error) {
      toast.error('데이터 삭제 실패.');
    } finally {
      setIsDeleting(false);
    }
  };

  const imageUpdateAndGetUrl = async (file: File) => {
    const fileExtension = file.name.split('.').pop();
    const storageRef = ref(
      firebaseStorage,
      `${CollectionEnum.PRODUCTS}/${Date.now()}.${fileExtension}`
    );
    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
  };

  // 이미지 변경 핸들러 수정
  const handleThumbnailChange = (
    event: ChangeEvent<HTMLInputElement>,
    id: string
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setChangedThumbnails((prev) => ({ ...prev, [id]: file }));
      setChangedData((prev) => ({
        ...prev,
        [id]: { ...prev[id], thumbnailUrl: imageUrl },
      }));
    }
  };

  const handleImgChange = (
    event: ChangeEvent<HTMLInputElement>,
    id: string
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

  // 새 이미지 핸들러 수정
  const handleNewThumbnailChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setNewThumbnailImage(file);
      setFocus('type');
    }
  };

  const handleNewImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setNewBannerImage(file);
      setFocus('type');
    }
  };

  const uploadImageToStorage = async (file: File): Promise<string> => {
    const fileExtension = file.name.split('.').pop();
    const storageRef = ref(
      firebaseStorage,
      `${CollectionEnum.PRODUCTS}/${Date.now()}.${fileExtension}`
    );
    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
  };

  const handleAddBanner = async (formData: ProductType) => {
    if (isCreating) return;

    try {
      setIsCreating(true);

      if (!newThumbnailImage || !newBannerImage) {
        toast.error('이미지를 추가해주세요.');
        return;
      }

      const thumbnailUrl = await uploadImageToStorage(newThumbnailImage);
      const imgUrl = await uploadImageToStorage(newBannerImage);
      const id = uuidv4();
      const now = dayjs().toISOString();
      const newData = {
        ...formData,
        id,
        createdAt: now,
        updatedAt: now,
        thumbnailUrl,
        imgUrl,
      };

      await addDoc(collection(firebaseDB, CollectionEnum.PRODUCTS), newData);
      setData((prevData) =>
        [...prevData, { ...newData, id: id }].sort((a, b) => a.order - b.order)
      );

      toast.success('데이터 추가 완료.');
      setNewThumbnailImage(null);
      setNewBannerImage(null);
      reset();
      setTimeout(() => {
        setFocus('type');
      }, 0);
    } catch (_error) {
    } finally {
      setIsCreating(false);
    }
  };

  useEffect(() => {
    setFocus('type');
  }, []);

  return (
    <div css={container}>
      <div css={header}>
        <form css={form} onSubmit={handleSubmit(handleAddBanner)}>
          <Grid template={headerTemplate} isWithPaddingHorizontal={false}>
            <label
              htmlFor="new-thumbnail-image"
              css={label}
              style={{
                background: `${
                  newThumbnailImage
                    ? `url(${URL.createObjectURL(
                        newThumbnailImage
                      )}) no-repeat center center/contain`
                    : '#EEEEEE'
                }`,
              }}
            />
            <input
              id="new-thumbnail-image"
              type="file"
              onChange={handleNewThumbnailChange}
              accept="image/*"
              css={hiddenInput}
            />

            <label
              htmlFor="new-banner-image"
              css={label}
              style={{
                background: `${
                  newBannerImage
                    ? `url(${URL.createObjectURL(
                        newBannerImage
                      )}) no-repeat center center/contain`
                    : '#EEEEEE'
                }`,
              }}
            />
            <input
              id="new-banner-image"
              type="file"
              onChange={handleNewImageChange}
              accept="image/*"
              css={hiddenInput}
            />

            <input
              {...register('type', { required: true })}
              placeholder="타입"
            />

            <input
              {...register('name', { required: true })}
              placeholder="이름"
            />

            <input
              {...register('desc', { required: true })}
              placeholder="설명"
            />

            <input
              type="number"
              {...register('order', { required: true, valueAsNumber: true })}
              placeholder="순서"
              css={alignCenterInput}
            />

            <input type="submit" css={hiddenInput} />

            <button
              type="submit"
              css={css`
                ${button};
                ${createButton};
              `}
              disabled={!isFormFilled()}
            >
              {isCreating ? (
                <BeatLoader margin={2.2} size={5} color={palette.white} />
              ) : (
                <span>추가</span>
              )}
            </button>
          </Grid>
        </form>

        <div css={buttons}>
          <button
            onClick={handleUpdateClick}
            css={css`
              ${button};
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

          <button
            onClick={handleDeleteClick}
            css={css`
              ${button};
              ${deleteButton};
            `}
            disabled={checkedItems.length === 0}
          >
            {isDeleting ? (
              <BeatLoader margin={2.2} size={5} color={palette.white} />
            ) : (
              <span>삭제</span>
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
            <span>썸네일</span>
            <span>상세</span>
            <span css={alignLeftLabel}>타입</span>
            <span css={alignLeftLabel}>이름</span>
            <span css={alignLeftLabel}>설명</span>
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
                  htmlFor={`thumbnail-image-${data.id}`}
                  css={label}
                  style={{
                    background: `${
                      changedData[data.id]?.thumbnailUrl || data.thumbnailUrl
                        ? `url(${
                            changedData[data.id]?.thumbnailUrl ||
                            data.thumbnailUrl
                          }) no-repeat center center/contain`
                        : '#EEEEEE'
                    }`,
                  }}
                />
                <input
                  id={`thumbnail-image-${data.id}`}
                  type="file"
                  onChange={(event) => handleThumbnailChange(event, data.id)}
                  css={hiddenInput}
                />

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
                  onChange={(event) => handleImgChange(event, data.id)}
                  css={hiddenInput}
                />

                <input
                  type="text"
                  name="type"
                  defaultValue={data.type}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="name"
                  defaultValue={data.name}
                  onChange={(event) => handleInputChange(event, data.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="desc"
                  defaultValue={data.desc}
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

      {data.length > itemsPerPage && (
        <Pagination
          totalPages={Math.ceil(data.length / itemsPerPage)}
          currentPage={currentPage}
          onPageChange={handlePaginationChange}
        />
      )}
    </div>
  );
}
