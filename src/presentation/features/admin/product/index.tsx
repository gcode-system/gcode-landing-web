import { industryAdminRequest, uploadIndustryImage } from '@/application/industry/adminClient';
import { ProductRenewType } from '@/infrastructure/dtos/product_renew';
import { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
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
import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { BeatLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const itemsPerPage: number = 10;

const headerTemplate =
  '6rem 22rem 22rem 28rem minmax(16rem, 1fr) minmax(16rem, 1fr) 5.2rem auto';

const tableTemplate =
  '2.2rem 2.8rem 6rem 22rem 22rem 28rem minmax(16rem, 1fr) minmax(16rem, 1fr) 13.2rem 13.2rem 13.2rem 4rem';

// Minimum width of all 12 tracks + 11 gaps + Grid horizontal padding
// + the nested row indent. The heading and list must share this width;
// otherwise the grid overflows its white row background.
const tableContentWidth = css`
  width: 100%;
  min-width: 189.4rem;
  flex-shrink: 0;
`;

const selectInput = css`
  padding: 0.8rem 0;
  border-bottom: 0.1rem solid rgba(0, 0, 0, 0.1);
  text-align: left;
`;

const nestedItem = css`
  ${item};
  flex-direction: column;
  align-items: stretch;
`;

const parentRow = css`
  width: 100%;
`;

const childRows = css`
  width: 100%;
  padding-left: 4rem;
  background: #eeeeee;
  border-top: 0.1rem solid #eeeeee;
`;

const childRow = css`
  position: relative;
  width: 100%;

  &:not(:last-child) {
    border-bottom: 0.1rem solid #eeeeee;
  }

  &::before {
    content: '↳';
    position: absolute;
    top: 50%;
    left: -1rem;
    transform: translateY(-50%);
    color: #2d5af0;
    font-weight: 700;
  }
`;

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

const normalizeType = (value?: string): string => {
  return String(value || '').trim();
};

const normalizeParentId = (value?: string): string => {
  return normalizeSlug(value);
};

const isRootProduct = (product: ProductRenewType): boolean => {
  return !normalizeParentId(product.parentId);
};

const getParentOptionValue = (product: ProductRenewType): string => {
  return normalizeSlug(product.slug) || product.id;
};

const normalizeProductData = (product: ProductRenewType): ProductRenewType => {
  return {
    ...product,
    type: normalizeType(product.type),
    parentId: normalizeParentId(product.parentId),
    slug: normalizeSlug(product.slug),
    order: Number(product.order),
  };
};

const isChildOfProduct = (
  childProduct: ProductRenewType,
  parentProduct: ProductRenewType,
): boolean => {
  const parentKey = normalizeParentId(childProduct.parentId);

  if (!parentKey) return false;

  return (
    parentKey === parentProduct.id ||
    parentKey === normalizeSlug(parentProduct.slug)
  );
};

const getChildCount = (
  products: ProductRenewType[],
  parentProduct: ProductRenewType,
): number => {
  return products.filter(
    (product) =>
      normalizeType(product.type) === normalizeType(parentProduct.type) &&
      isChildOfProduct(product, parentProduct),
  ).length;
};

const getChildProducts = (
  products: ProductRenewType[],
  parentProduct: ProductRenewType,
): ProductRenewType[] => {
  return products
    .filter(
      (product) =>
        normalizeType(product.type) === normalizeType(parentProduct.type) &&
        isChildOfProduct(product, parentProduct),
    )
    .sort((a, b) => a.order - b.order);
};

const getParentProductList = (
  products: ProductRenewType[],
  type: string,
  excludedId?: string,
): ProductRenewType[] => {
  return products
    .filter(
      (product) =>
        product.id !== excludedId &&
        normalizeType(product.type) === normalizeType(type) &&
        isRootProduct(product),
    )
    .sort((a, b) => a.order - b.order);
};

const findParentProduct = (
  products: ProductRenewType[],
  product: ProductRenewType,
): ProductRenewType | null => {
  const parentKey = normalizeParentId(product.parentId);

  if (!parentKey) return null;

  return (
    products.find(
      (item) =>
        item.id !== product.id &&
        normalizeType(item.type) === normalizeType(product.type) &&
        isRootProduct(item) &&
        (item.id === parentKey || normalizeSlug(item.slug) === parentKey),
    ) || null
  );
};

const getScopeParentKey = (
  products: ProductRenewType[],
  product: ProductRenewType,
): string => {
  const parentProduct = findParentProduct(products, product);

  return parentProduct ? parentProduct.id : '';
};

type DuplicatedSlugResult = {
  product: ProductRenewType;
  duplicatedProduct: ProductRenewType;
  slug: string;
  parentProduct: ProductRenewType | null;
};

type SameSlugAsParentResult = {
  product: ProductRenewType;
  parentProduct: ProductRenewType;
  slug: string;
};

const findDuplicatedSlugProduct = (
  products: ProductRenewType[],
): DuplicatedSlugResult | null => {
  const slugMap = new Map<string, ProductRenewType>();

  for (const product of products) {
    const type = normalizeType(product.type);
    const parentKey = getScopeParentKey(products, product);
    const slug = normalizeSlug(product.slug);

    if (!type || !slug) continue;

    const key = `${type}__${parentKey}__${slug}`;
    const savedProduct = slugMap.get(key);

    if (savedProduct && savedProduct.id !== product.id) {
      return {
        product,
        duplicatedProduct: savedProduct,
        slug,
        parentProduct: findParentProduct(products, product),
      };
    }

    slugMap.set(key, product);
  }

  return null;
};

const findSameSlugAsParentProduct = (
  products: ProductRenewType[],
): SameSlugAsParentResult | null => {
  for (const product of products) {
    const parentKey = normalizeParentId(product.parentId);
    const productSlug = normalizeSlug(product.slug);

    if (!parentKey || !productSlug) continue;

    if (parentKey === productSlug) {
      const parentProduct = findParentProduct(products, product);

      return {
        product,
        parentProduct: parentProduct || product,
        slug: productSlug,
      };
    }

    const parentProduct = findParentProduct(products, product);

    if (!parentProduct) continue;

    const parentSlug = normalizeSlug(parentProduct.slug);

    if (!parentSlug) continue;

    if (productSlug === parentSlug) {
      return {
        product,
        parentProduct,
        slug: productSlug,
      };
    }
  }

  return null;
};

const findInvalidParentProduct = (
  products: ProductRenewType[],
): ProductRenewType | null => {
  for (const product of products) {
    const parentKey = normalizeParentId(product.parentId);

    if (!parentKey) continue;

    const parentProduct = findParentProduct(products, product);

    if (!parentProduct) {
      return product;
    }

    if (parentProduct.id === product.id) {
      return product;
    }

    if (!isRootProduct(parentProduct)) {
      return product;
    }

    if (normalizeType(parentProduct.type) !== normalizeType(product.type)) {
      return product;
    }

    if (getChildCount(products, product) > 0) {
      return product;
    }
  }

  return null;
};

export function AdminProduct({
  initialData,
  productTypesData,
  industry = false,
}: {
  industry?: boolean;
  initialData: ProductRenewType[];
  productTypesData: ProductTypeRenewType[];
}): React.ReactNode {
  const adminPath = industry ? '/admin/industry' : '/admin/product';
  const itemLabel = industry ? '아이템' : '제품';
  const typeLabel = industry ? '업종구분' : '제품구분';
  const [data, setData] = useState<ProductRenewType[]>(
    [...initialData].sort((a, b) => a.order - b.order),
  );
  const [changedData, setChangedData] = useState<
    Record<string, ProductRenewType>
  >({});
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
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

  const watchedType = normalizeType(watchedFields.type);

  const sortedProductTypes = useMemo(
    () => [...productTypesData].sort((a, b) => a.order - b.order),
    [productTypesData],
  );

  const newParentOptions = useMemo(() => {
    return getParentProductList(data, watchedType);
  }, [data, watchedType]);

  const rootData = useMemo(() => {
    return data
      .filter((product) => isRootProduct(product))
      .sort((a, b) => a.order - b.order);
  }, [data]);

  const visibleData = rootData.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage,
  );

  const childCountMap = useMemo(() => {
    const map = new Map<string, number>();

    data.forEach((product) => {
      map.set(product.id, getChildCount(data, product));
    });

    return map;
  }, [data]);

  const isFormFilled = () => {
    return (
      newThumbnailImage &&
      watchedFields.type &&
      watchedFields.name &&
      watchedFields.desc &&
      watchedFields.order !== undefined &&
      watchedFields.order !== null
    );
  };

  const handlePaginationChange = (event: { selected: number }) => {
    setCurrentPage(event.selected);
    setChangedData({});
    setCheckedItems([]);
  };

  const confirmAction = (message: string): boolean => {
    return window.confirm(message);
  };

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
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
      updatedValue = normalizeType(value);
    }

    if (name === 'parentId') {
      updatedValue = normalizeParentId(value);
    }

    if (name === 'slug') {
      updatedValue = normalizeSlug(value);
    }

    const currentData = changedData[id] || originalItem;

    const updatedData = {
      ...currentData,
      [name]: updatedValue,
      ...(name === 'type' ? { parentId: '' } : {}),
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
      const updatedData = { ...normalizeProductData(newData), updatedAt: dayjs().toISOString() };
      if (industry) {
        await industryAdminRequest({ action: 'update', entity: 'card', id, data: updatedData });
      } else {
        const q = query(collection(firebaseDB, CollectionEnum.PRODUCTS_RENEW), where('id', '==', id));
        const snapshot = await getDocs(q);
        const dataRef = snapshot.docs[0];
        if (!dataRef) throw new Error('수정할 문서를 찾지 못했습니다.');
        await updateDoc(dataRef.ref, updatedData);
      }

      setData((prevData) =>
        prevData
          .map((item) => (item.id === id ? { ...item, ...updatedData } : item))
          .sort((a, b) => a.order - b.order),
      );
    } catch (_error) {
      if (industry) throw _error;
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

    if (preparedUpdates.length === 0) return;

    const nextData = data.map((item) => {
      const changedItem = preparedUpdates.find(
        (updatedItem) => updatedItem.id === item.id,
      );

      return changedItem ? changedItem.data : item;
    });

    const sameSlugAsParentProduct = findSameSlugAsParentProduct(nextData);

    if (sameSlugAsParentProduct) {
      toast.error(
        `"${sameSlugAsParentProduct.product.name}"의 URL은 이미 있어요.\n다른 URL로 바꿔주세요.`,
      );
      return;
    }

    const invalidParentProduct = findInvalidParentProduct(nextData);

    if (invalidParentProduct) {
      toast.error(
        `"${invalidParentProduct.name}"의 상위 제품이 없어요.\n상위 제품을 다시 선택해주세요.`,
      );
      return;
    }

    const duplicatedSlugResult = findDuplicatedSlugProduct(nextData);

    if (duplicatedSlugResult) {
      toast.error(
        `"${duplicatedSlugResult.product.name}"의 URL은 이미 있어요.\n다른 URL로 바꿔주세요.`,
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
          if (!industry && data[index].thumbnailUrl) {
            await deleteImage(data[index].thumbnailUrl);
          }

          const thumbnailUrl = await imageUpdateAndGetUrl(thumbnailFile);
          updatedItemData.thumbnailUrl = thumbnailUrl;

          if (!industry) setChangedThumbnails((prev) => {
            const newChangedThumbnails = { ...prev };
            delete newChangedThumbnails[id];
            return newChangedThumbnails;
          });
        }

        await updateDocument(id, updatedItemData);
        if (industry && thumbnailFile) setChangedThumbnails((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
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

    const selectedSet = new Set(checkedItems);

    const remainingChild = data.find((product) => {
      const parentKey = normalizeParentId(product.parentId);

      if (!parentKey) return false;

      const parentProduct = data.find(
        (item) =>
          selectedSet.has(item.id) &&
          (item.id === parentKey || normalizeSlug(item.slug) === parentKey),
      );

      return !!parentProduct && !selectedSet.has(product.id);
    });

    if (remainingChild) {
      toast.error(
        `"${remainingChild.name}"의 상위 제품이 함께 삭제됩니다. 하위 제품도 같이 선택하거나 먼저 이동해주세요.`,
      );
      return;
    }

    const confirmation = window.confirm('선택하신 데이터를 지우시겠습니까?');
    if (!confirmation) return;

    setIsDeleting(true);

    try {
      const orderedIds = industry ? [...checkedItems].sort((a, b) => Number(!data.find((item) => item.id === a)?.parentId) - Number(!data.find((item) => item.id === b)?.parentId)) : checkedItems;
      for (const id of orderedIds) {
        if (industry) {
          await industryAdminRequest({ action: 'delete', entity: 'card', id });
          setData((prev) => prev.filter((item) => item.id !== id));
          setCheckedItems((prev) => prev.filter((item) => item !== id));
          continue;
        }
        const selectedData = data.find((item) => item.id === id);

        if (selectedData) {
          if (!industry && selectedData.thumbnailUrl) {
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

      const newTotalPages = Math.ceil(
        newData.filter((product) => isRootProduct(product)).length /
          itemsPerPage,
      );

      if (currentPage >= newTotalPages) {
        setCurrentPage(Math.max(newTotalPages - 1, 0));
      }

      setCheckedItems([]);
      toast.success('데이터 삭제 완료.');
    } catch (_error) {
      toast.error(industry && _error instanceof Error ? _error.message : '데이터 삭제 실패.');
    } finally {
      setIsDeleting(false);
    }
  };

  const imageUpdateAndGetUrl = async (file: File) => {
    if (industry) return uploadIndustryImage(file);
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

  const handleNewThumbnailChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setNewThumbnailImage(file);
      setFocus('type');
    }
  };

  const uploadImageToStorage = async (file: File): Promise<string> => {
    if (industry) return uploadIndustryImage(file);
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

      const normalizedType = normalizeType(formData.type);
      const normalizedParentId = normalizeParentId(formData.parentId);
      const normalizedSlug = normalizeSlug(formData.slug);

      if (!normalizedType) {
        toast.error(`${typeLabel}을 선택해주세요.`);
        return;
      }

      if (normalizedParentId) {
        const parentProduct = data.find(
          (item) =>
            normalizeType(item.type) === normalizedType &&
            isRootProduct(item) &&
            (item.id === normalizedParentId ||
              normalizeSlug(item.slug) === normalizedParentId),
        );

        if (!parentProduct) {
          toast.error('상위 제품이 없어요.\n상위 제품을 다시 선택해주세요.');
          return;
        }
      }

      const preparedNewData: ProductRenewType = {
        ...formData,
        id: uuidv4(),
        type: normalizedType,
        parentId: normalizedParentId,
        slug: normalizedSlug,
        order: Number(formData.order),
        createdAt: dayjs().toISOString(),
        updatedAt: dayjs().toISOString(),
        thumbnailUrl: '',
        faqTitle: 'FAQ',
        faqs: [],
        inquiryEnabled: true,
      };

      const nextData = [...data, preparedNewData];

      const sameSlugAsParentProduct = findSameSlugAsParentProduct(nextData);

      if (sameSlugAsParentProduct) {
        toast.error(
          `"${sameSlugAsParentProduct.product.name}"의 URL은 이미 있어요.\n다른 URL로 바꿔주세요.`,
        );
        return;
      }

      const duplicatedSlugResult = findDuplicatedSlugProduct(nextData);

      if (duplicatedSlugResult) {
        toast.error(
          `"${duplicatedSlugResult.product.name}"의 URL은 이미 있어요.\n다른 URL로 바꿔주세요.`,
        );
        return;
      }

      const thumbnailUrl = await uploadImageToStorage(newThumbnailImage);
      const now = dayjs().toISOString();

      const newData: ProductRenewType = {
        ...preparedNewData,
        createdAt: now,
        updatedAt: now,
        thumbnailUrl,
      };

      if (industry) await industryAdminRequest({ action: 'create', entity: 'card', id: newData.id, data: newData });
      else await addDoc(collection(firebaseDB, CollectionEnum.PRODUCTS_RENEW), newData);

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
      toast.error(industry && _error instanceof Error ? _error.message : '데이터 추가 실패.');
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

            <select {...register('type', { required: true })} css={selectInput}>
              <option value="">{typeLabel} 선택</option>
              {sortedProductTypes.map((productType) => (
                <option key={productType.id} value={productType.type}>
                  {productType.title}
                </option>
              ))}
            </select>

            <select {...register('parentId')} css={selectInput}>
              <option value="">상위 {itemLabel} 없음</option>
              {newParentOptions.map((parentProduct) => (
                <option
                  key={parentProduct.id}
                  value={industry ? parentProduct.id : getParentOptionValue(parentProduct)}
                >
                  {parentProduct.name}
                </option>
              ))}
            </select>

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

      <div css={[table, css`min-width: 0; overflow: auto;`]}>
        <div css={[th, tableContentWidth]}>
          <Grid template={tableTemplate}>
            <span></span>
            <span></span>
            <span>썸네일</span>
            <span css={alignLeftLabel}>{typeLabel}</span>
            <span css={alignLeftLabel}>상위 {itemLabel}</span>
            <span css={alignLeftLabel}>URL 주소값</span>
            <span css={alignLeftLabel}>이름</span>
            <span css={alignLeftLabel}>설명</span>
            <span>상세 페이지 수정</span>
            <span>FAQ 관리</span>
            <span>문의 상품 관리</span>
            <span>순서</span>
          </Grid>
        </div>

        <ul
          css={css`
            ${items};
            ${tableContentWidth};
            display: flex;
            flex-direction: column;
            height: auto;
            min-height: 100%;
          `}
        >
          {visibleData.map((product, index) => {
            const currentProduct = changedData[product.id] || product;
            const currentType = normalizeType(currentProduct.type);
            const currentParentId = normalizeParentId(currentProduct.parentId);
            const hasChildren = (childCountMap.get(product.id) || 0) > 0;
            const parentOptions = getParentProductList(
              data,
              currentType,
              product.id,
            );
            const children = getChildProducts(data, product);

            return (
              <li
                key={product.id}
                css={css`
                  ${nestedItem};
                  ${changedData[product.id] ? activeItem : ''}
                `}
              >
                <div css={parentRow}>
                  <Grid template={tableTemplate} useLargePadding>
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
                      onChange={(event) =>
                        handleThumbnailChange(event, product.id)
                      }
                      css={hiddenInput}
                    />

                    <select
                      name="type"
                      value={currentType}
                      onChange={(event) => handleInputChange(event, product.id)}
                      css={selectInput}
                      disabled={hasChildren}
                      title={
                        hasChildren
                          ? '하위 제품이 있는 항목은 제품구분을 변경할 수 없습니다.'
                          : ''
                      }
                    >
                      <option value="">{typeLabel} 선택</option>
                      {sortedProductTypes.map((productType) => (
                        <option key={productType.id} value={productType.type}>
                          {productType.title}
                        </option>
                      ))}
                    </select>

                    <select
                      name="parentId"
                      value={currentParentId}
                      onChange={(event) => handleInputChange(event, product.id)}
                      css={selectInput}
                      disabled={hasChildren}
                      title={
                        hasChildren
                          ? '하위 제품이 있는 항목은 상위 제품을 지정할 수 없습니다.'
                          : ''
                      }
                    >
                      <option value="">상위 {itemLabel} 없음</option>
                      {parentOptions.map((parentProduct) => (
                        <option
                          key={parentProduct.id}
                          value={industry ? parentProduct.id : getParentOptionValue(parentProduct)}
                        >
                          {parentProduct.name}
                        </option>
                      ))}
                    </select>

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

                    <Link
                      href={`${adminPath}/${product.id}`}
                      css={linkButton}
                    >
                      <span>상세 페이지 수정</span>
                    </Link>

                    <Link
                      href={`${adminPath}/${product.id}/faq`}
                      css={linkButton}
                    >
                      <span>FAQ 관리</span>
                    </Link>

                    <Link
                      href={`${adminPath}/${product.id}/inquiry`}
                      css={linkButton}
                    >
                      <span>문의 상품 관리</span>
                    </Link>

                    <input
                      type="number"
                      name="order"
                      defaultValue={product.order}
                      onChange={(event) => handleInputChange(event, product.id)}
                    />
                  </Grid>
                </div>

                {children.length > 0 && (
                  <div css={childRows}>
                    {children.map((childProduct, childIndex) => {
                      const currentChildProduct =
                        changedData[childProduct.id] || childProduct;
                      const currentChildType = normalizeType(
                        currentChildProduct.type,
                      );
                      const currentChildParentId = normalizeParentId(
                        currentChildProduct.parentId,
                      );
                      const childParentOptions = getParentProductList(
                        data,
                        currentChildType,
                        childProduct.id,
                      );

                      return (
                        <div
                          key={childProduct.id}
                          css={css`
                            ${childRow};
                            ${changedData[childProduct.id] ? activeItem : ''}
                          `}
                        >
                          <Grid template={tableTemplate} useLargePadding>
                            <input
                              type="checkbox"
                              checked={checkedItems.includes(childProduct.id)}
                              onChange={(event) =>
                                handleCheckboxChange(
                                  childProduct.id,
                                  event.target.checked,
                                )
                              }
                              css={checkbox}
                            />

                            <span>
                              {currentPage * itemsPerPage + index + 1}-
                              {childIndex + 1}.
                            </span>

                            <label
                              htmlFor={`thumbnail-image-${childProduct.id}`}
                              css={label}
                              style={{
                                background: `${
                                  changedData[childProduct.id]?.thumbnailUrl ||
                                  childProduct.thumbnailUrl
                                    ? `url(${
                                        changedData[childProduct.id]
                                          ?.thumbnailUrl ||
                                        childProduct.thumbnailUrl
                                      }) no-repeat center center/contain`
                                    : '#EEEEEE'
                                }`,
                              }}
                            />
                            <input
                              id={`thumbnail-image-${childProduct.id}`}
                              type="file"
                              onChange={(event) =>
                                handleThumbnailChange(event, childProduct.id)
                              }
                              css={hiddenInput}
                            />

                            <select
                              name="type"
                              value={currentChildType}
                              onChange={(event) =>
                                handleInputChange(event, childProduct.id)
                              }
                              css={selectInput}
                            >
                              <option value="">{typeLabel} 선택</option>
                              {sortedProductTypes.map((productType) => (
                                <option
                                  key={productType.id}
                                  value={productType.type}
                                >
                                  {productType.title}
                                </option>
                              ))}
                            </select>

                            <select
                              name="parentId"
                              value={currentChildParentId}
                              onChange={(event) =>
                                handleInputChange(event, childProduct.id)
                              }
                              css={selectInput}
                            >
                              <option value="">상위 {itemLabel} 없음</option>
                              {childParentOptions.map((parentProduct) => (
                                <option
                                  key={parentProduct.id}
                                  value={industry ? parentProduct.id : getParentOptionValue(parentProduct)}
                                >
                                  {parentProduct.name}
                                </option>
                              ))}
                            </select>

                            <input
                              type="text"
                              name="slug"
                              defaultValue={childProduct.slug || ''}
                              placeholder="예: delivery"
                              onChange={(event) =>
                                handleInputChange(event, childProduct.id)
                              }
                              css={alignLeftInput}
                            />

                            <input
                              type="text"
                              name="name"
                              defaultValue={childProduct.name}
                              onChange={(event) =>
                                handleInputChange(event, childProduct.id)
                              }
                              css={alignLeftInput}
                            />

                            <input
                              type="text"
                              name="desc"
                              defaultValue={childProduct.desc}
                              onChange={(event) =>
                                handleInputChange(event, childProduct.id)
                              }
                              css={alignLeftInput}
                            />

                            <Link
                              href={`${adminPath}/${childProduct.id}`}
                              css={linkButton}
                            >
                              <span>상세 페이지 수정</span>
                            </Link>

                            <Link
                              href={`${adminPath}/${childProduct.id}/faq`}
                              css={linkButton}
                            >
                              <span>FAQ 관리</span>
                            </Link>

                            <Link
                              href={`${adminPath}/${childProduct.id}/inquiry`}
                              css={linkButton}
                            >
                              <span>문의 상품 관리</span>
                            </Link>

                            <input
                              type="number"
                              name="order"
                              defaultValue={childProduct.order}
                              onChange={(event) =>
                                handleInputChange(event, childProduct.id)
                              }
                            />
                          </Grid>
                        </div>
                      );
                    })}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {rootData.length > itemsPerPage && (
        <Pagination
          totalPages={Math.ceil(rootData.length / itemsPerPage)}
          currentPage={currentPage}
          onPageChange={handlePaginationChange}
        />
      )}
    </div>
  );
}
