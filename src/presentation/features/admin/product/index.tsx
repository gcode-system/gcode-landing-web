import { ProductRenewType } from '@/infrastructure/dtos/product_renew';
import { css } from '@emotion/react';
import { CollectionEnum } from '@infrastructure/enums/collections';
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
  linkButton,
  table,
  th,
  updateButton,
} from '@presentation/assets/styles/common';
import { palette } from '@presentation/assets/styles/palette';
import { Grid } from '@presentation/components/grid';
import { Hr } from '@presentation/components/hr';
import Pagination from '@presentation/components/pagenation';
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
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from 'firebase/storage';
import { firebaseDB, firebaseStorage } from 'initFirebase';
import isEqual from 'lodash/isEqual';
import Link from 'next/link';
import { ChangeEvent, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { BeatLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const itemsPerPage: number = 10;
const headerTemplate =
  '6rem 8rem 18rem minmax(16rem, 1fr) minmax(16rem, 1fr) 5.2rem auto';
const tableTemplate =
  '2.2rem 2.8rem 6rem 8rem 18rem minmax(16rem, 1fr) minmax(16rem, 1fr) 13.2rem 4rem';

const normalizeSlug = (value?: string): string => {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/_+/g, '-')
    .replace(/[^a-z0-9가-힣-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
};

const normalizeProductData = (product: ProductRenewType): ProductRenewType => {
  return {
    ...product,
    type: String(product.type || '').trim(),
    slug: normalizeSlug(product.slug),
    order: Number(product.order),
  };
};

const findDuplicatedSlugProduct = (
  products: ProductRenewType[],
): ProductRenewType | null => {
  const slugMap = new Map<string, string>();

  for (const product of products) {
    const type = String(product.type || '').trim();
    const slug = normalizeSlug(product.slug);

    if (!type || !slug) continue;

    const key = `${type}__${slug}`;
    const savedId = slugMap.get(key);

    if (savedId && savedId !== product.id) {
      return product;
    }

    slugMap.set(key, product.id);
  }

  return null;
};

export function AdminProduct({
  initialData,
}: {
  initialData: ProductRenewType[];
}): React.ReactNode {
  const [data, setData] = useState<ProductRenewType[]>(initialData);
  const [changedData, setChangedData] = useState<
    Record<string, ProductRenewType>
  >({});
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [changedImages, setChangedImages] = useState<Record<string, File>>({});
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const [changedThumbnails, setChangedThumbnails] = useState<
    Record<string, File>
  >({});
  const [newThumbnailImage, setNewThumbnailImage] = useState<File | null>(null);

  const { register, reset, handleSubmit, setFocus, watch } =
    useForm<ProductRenewType>();
  const watchedFields = watch();

  const isFormFilled = () => {
    return (
      newThumbnailImage &&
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

    if (!originalItem) return;

    let updatedValue: string | number = value;

    if (name === 'order') {
      updatedValue = Number(value);
    }

    if (name === 'type') {
      updatedValue = value.trim();
    }

    if (name === 'slug') {
      updatedValue = normalizeSlug(value);
    }

    const currentData = changedData[id] || originalItem;
    const updatedData = {
      ...currentData,
      [name]: updatedValue,
    } as ProductRenewType;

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

  const updateDocument = async (id: string, newData: ProductRenewType) => {
    try {
      const q = query(
        collection(firebaseDB, CollectionEnum.PRODUCTS_RENEW),
        where('id', '==', id),
      );
      const querySnapshot = await getDocs(q);
      const dataRef = querySnapshot.docs[0];

      if (!dataRef) {
        toast.error('수정할 문서를 찾지 못했습니다.');
        return;
      }

      const updatedData = {
        ...normalizeProductData(newData),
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

    const preparedUpdates = Object.entries(changedData)
      .map(([id, itemData]) => {
        const originalItem = data.find((d) => d.id === id);

        if (!originalItem) return null;

        return {
          id,
          data: normalizeProductData({
            ...originalItem,
            ...itemData,
          }),
        };
      })
      .filter(
        (item): item is { id: string; data: ProductRenewType } => item !== null,
      );

    const nextData = data.map((item) => {
      const changedItem = preparedUpdates.find(
        (updatedItem) => updatedItem.id === item.id,
      );

      return changedItem ? changedItem.data : item;
    });

    const duplicatedSlugProduct = findDuplicatedSlugProduct(nextData);

    if (duplicatedSlugProduct) {
      toast.error(
        `"${duplicatedSlugProduct.name}"의 URL 주소값이 같은 타입 안에서 중복됩니다.`,
      );
      return;
    }

    setIsUpdating(true);

    const totalCount = preparedUpdates.length;
    let successCount = 0;
    let failedCount = 0;

    for (const { id, data: itemData } of preparedUpdates) {
      try {
        const index = data.findIndex((d) => d.id === id);
        const thumbnailFile = changedThumbnails[id];
        const updatedItemData = { ...itemData };

        if (thumbnailFile) {
          if (data[index].thumbnailUrl) {
            await deleteImage(data[index].thumbnailUrl);
          }

          const thumbnailUrl = await imageUpdateAndGetUrl(thumbnailFile);
          updatedItemData.thumbnailUrl = thumbnailUrl;

          setChangedThumbnails((prev) => {
            const newChangedThumbnails = { ...prev };
            delete newChangedThumbnails[id];
            return newChangedThumbnails;
          });
        }

        await updateDocument(id, updatedItemData);
        successCount++;

        setChangedData((prevData) => {
          const newData = { ...prevData };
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

    if (failedCount > 0) {
      toast.error(`${totalCount}개 중 ${failedCount}개 수정 실패.`);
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
          if (selectedData.thumbnailUrl) {
            await deleteImage(selectedData.thumbnailUrl);
          }
        }

        const q = query(
          collection(firebaseDB, CollectionEnum.PRODUCTS_RENEW),
          where('id', '==', selectedData?.id),
        );
        const querySnapshot = await getDocs(q);
        const dataRef = querySnapshot.docs[0];

        if (dataRef) {
          await deleteDoc(dataRef.ref);
        }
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
      `${CollectionEnum.PRODUCTS_RENEW}/${Date.now()}.${fileExtension}`,
    );

    await uploadBytes(storageRef, file);

    return getDownloadURL(storageRef);
  };

  const handleThumbnailChange = (
    event: ChangeEvent<HTMLInputElement>,
    id: string,
  ) => {
    const file = event.target.files?.[0];
    const originalItem = data.find((d) => d.id === id);

    if (file && originalItem) {
      const imageUrl = URL.createObjectURL(file);

      setChangedThumbnails((prev) => ({ ...prev, [id]: file }));
      setChangedData((prev) => ({
        ...prev,
        [id]: {
          ...originalItem,
          ...prev[id],
          thumbnailUrl: imageUrl,
        },
      }));
    }
  };

  const handleImgChange = (
    event: ChangeEvent<HTMLInputElement>,
    id: string,
  ) => {
    const file = event.target.files?.[0];
    const originalItem = data.find((d) => d.id === id);

    if (file && originalItem) {
      const imageUrl = URL.createObjectURL(file);

      setChangedImages((prev) => ({ ...prev, [id]: file }));
      setChangedData((prev) => ({
        ...prev,
        [id]: {
          ...originalItem,
          ...prev[id],
          imgUrl: imageUrl,
        },
      }));
    }
  };

  const handleNewThumbnailChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setNewThumbnailImage(file);
      setFocus('type');
    }
  };

  const uploadImageToStorage = async (file: File): Promise<string> => {
    const fileExtension = file.name.split('.').pop();
    const storageRef = ref(
      firebaseStorage,
      `${CollectionEnum.PRODUCTS_RENEW}/${Date.now()}.${fileExtension}`,
    );

    await uploadBytes(storageRef, file);

    return getDownloadURL(storageRef);
  };

  const handleAddBanner = async (formData: ProductRenewType) => {
    if (isCreating) return;

    try {
      setIsCreating(true);

      if (!newThumbnailImage) {
        toast.error('이미지를 추가해주세요.');
        return;
      }

      const normalizedType = String(formData.type || '').trim();
      const normalizedSlug = normalizeSlug(formData.slug);

      const isDuplicatedSlug =
        normalizedSlug &&
        data.some(
          (item) =>
            String(item.type || '').trim() === normalizedType &&
            normalizeSlug(item.slug) === normalizedSlug,
        );

      if (isDuplicatedSlug) {
        toast.error('같은 타입 안에 동일한 URL 주소값이 이미 있습니다.');
        return;
      }

      const thumbnailUrl = await uploadImageToStorage(newThumbnailImage);
      const id = uuidv4();
      const now = dayjs().toISOString();

      const newData: ProductRenewType = {
        ...formData,
        id,
        type: normalizedType,
        slug: normalizedSlug,
        order: Number(formData.order),
        createdAt: now,
        updatedAt: now,
        thumbnailUrl,
      };

      await addDoc(
        collection(firebaseDB, CollectionEnum.PRODUCTS_RENEW),
        newData,
      );

      setData((prevData) =>
        [...prevData, newData].sort((a, b) => a.order - b.order),
      );

      toast.success('데이터 추가 완료.');
      setNewThumbnailImage(null);
      reset();

      setTimeout(() => {
        setFocus('type');
      }, 0);
    } catch (_error) {
      toast.error('데이터 추가 실패.');
    } finally {
      setIsCreating(false);
    }
  };

  useEffect(() => {
    setFocus('type');
  }, [setFocus]);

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
                        newThumbnailImage,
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

            <input
              {...register('type', { required: true })}
              placeholder="타입"
            />

            <input
              {...register('slug')}
              placeholder="URL 주소값 선택 예: smt-t266"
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
            <span css={alignLeftLabel}>타입</span>
            <span css={alignLeftLabel}>URL 주소값</span>
            <span css={alignLeftLabel}>이름</span>
            <span css={alignLeftLabel}>설명</span>
            <span>상세 페이지 수정</span>
            <span>순서</span>
          </Grid>
        </div>

        <ul css={items}>
          {visibleData.map((product, index) => (
            <li
              key={product.id}
              css={css`
                ${item};
                ${changedData[product.id] ? activeItem : ''}
              `}
            >
              <Grid template={tableTemplate}>
                <input
                  type="checkbox"
                  checked={checkedItems.includes(product.id)}
                  onChange={(event) =>
                    handleCheckboxChange(product.id, event.target.checked)
                  }
                  css={checkbox}
                />

                <span>{currentPage * itemsPerPage + index + 1}.</span>

                <label
                  htmlFor={`thumbnail-image-${product.id}`}
                  css={label}
                  style={{
                    background: `${
                      changedData[product.id]?.thumbnailUrl ||
                      product.thumbnailUrl
                        ? `url(${
                            changedData[product.id]?.thumbnailUrl ||
                            product.thumbnailUrl
                          }) no-repeat center center/contain`
                        : '#EEEEEE'
                    }`,
                  }}
                />
                <input
                  id={`thumbnail-image-${product.id}`}
                  type="file"
                  onChange={(event) => handleThumbnailChange(event, product.id)}
                  css={hiddenInput}
                />

                <input
                  type="text"
                  name="type"
                  defaultValue={product.type}
                  onChange={(event) => handleInputChange(event, product.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="slug"
                  defaultValue={product.slug || ''}
                  placeholder="예: smt-t266"
                  onChange={(event) => handleInputChange(event, product.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="name"
                  defaultValue={product.name}
                  onChange={(event) => handleInputChange(event, product.id)}
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="desc"
                  defaultValue={product.desc}
                  onChange={(event) => handleInputChange(event, product.id)}
                  css={alignLeftInput}
                />

                <Link href={`/admin/product/${product.id}`} css={linkButton}>
                  <span>상세 페이지 수정</span>
                </Link>

                <input
                  type="number"
                  name="order"
                  defaultValue={product.order}
                  onChange={(event) => handleInputChange(event, product.id)}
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
