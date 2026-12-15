import { industryAdminRequest } from '@/application/industry/adminClient';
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
import { firebaseDB } from 'initFirebase';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { BeatLoader } from 'react-spinners';
import { css } from '@emotion/react';
import { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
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
  table,
  th,
  updateButton,
} from '@presentation/assets/styles/common';

const itemsPerPage: number = 10;
const headerTemplate = 'minmax(16rem, 1fr) minmax(16rem, 2fr) 5.2rem auto';
const tableTemplate =
  '2.2rem 2.8rem minmax(16rem, 1fr) minmax(16rem, 2fr) 4rem';

const normalizeType = (value?: string): string => {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/_+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
};

const normalizeProductTypeData = (
  productType: ProductTypeRenewType,
): ProductTypeRenewType => {
  return {
    ...productType,
    type: normalizeType(productType.type),
    title: String(productType.title || '').trim(),
    order: Number(productType.order),
  };
};

const findDuplicatedType = (
  productTypes: ProductTypeRenewType[],
): ProductTypeRenewType | null => {
  const typeMap = new Map<string, string>();

  for (const productType of productTypes) {
    const type = normalizeType(productType.type);

    if (!type) continue;

    const savedId = typeMap.get(type);

    if (savedId && savedId !== productType.id) {
      return productType;
    }

    typeMap.set(type, productType.id);
  }

  return null;
};

export function AdminProductType({
  initialData,
  industry = false,
}: {
  industry?: boolean;
  initialData: ProductTypeRenewType[];
}): React.ReactNode {
  const [data, setData] = useState<ProductTypeRenewType[]>(
    [...initialData].sort((a, b) => a.order - b.order),
  );
  const [changedData, setChangedData] = useState<
    Record<string, ProductTypeRenewType>
  >({});
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const { register, reset, handleSubmit, setFocus, watch } =
    useForm<ProductTypeRenewType>();
  const watchedFields = watch();

  const isFormFilled = () => {
    return (
      watchedFields.type &&
      watchedFields.title &&
      watchedFields.order !== undefined &&
      watchedFields.order !== null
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

    if (name === 'type') {
      updatedValue = normalizeType(value);
    }

    if (name === 'title') {
      updatedValue = value.trim();
    }

    if (name === 'order') {
      updatedValue = Number(value);
    }

    const currentData = changedData[id] || originalItem;
    const updatedData = {
      ...currentData,
      [name]: updatedValue,
    } as ProductTypeRenewType;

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

  const updateDocument = async (id: string, newData: ProductTypeRenewType) => {
    try {
      const updatedData = { ...normalizeProductTypeData(newData), updatedAt: dayjs().toISOString() };
      if (industry) await industryAdminRequest({ action: 'update', entity: 'type', id, data: updatedData });
      else {
        const q = query(collection(firebaseDB, CollectionEnum.PRODUCT_TYPES_RENEW), where('id', '==', id));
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
          data: normalizeProductTypeData({
            ...originalItem,
            ...itemData,
          }),
        };
      })
      .filter(
        (item): item is { id: string; data: ProductTypeRenewType } =>
          item !== null,
      );

    if (preparedUpdates.length === 0) return;

    const nextData = data.map((item) => {
      const changedItem = preparedUpdates.find(
        (updatedItem) => updatedItem.id === item.id,
      );

      return changedItem ? changedItem.data : item;
    });

    const duplicatedType = findDuplicatedType(nextData);

    if (duplicatedType) {
      toast.error(`"${duplicatedType.title}"의 타입 영문 값이 중복됩니다.`);
      return;
    }

    setIsUpdating(true);

    const totalCount = preparedUpdates.length;
    let successCount = 0;
    let failedCount = 0;

    for (const { id, data: itemData } of preparedUpdates) {
      try {
        await updateDocument(id, itemData);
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

    const confirmation = window.confirm(
      industry ? '선택한 업종구분을 삭제하시겠습니까? 연결된 아이템이 있으면 삭제할 수 없습니다.' : '선택하신 제품구분 데이터를 지우시겠습니까?\n이미 제품에서 사용 중인 구분이라면 제품 목록에서 선택할 수 없게 됩니다.',
    );
    if (!confirmation) return;

    setIsDeleting(true);

    try {
      for (const id of checkedItems) {
        if (industry) {
          await industryAdminRequest({ action: 'delete', entity: 'type', id });
          setData((prev) => prev.filter((item) => item.id !== id));
          setCheckedItems((prev) => prev.filter((item) => item !== id));
          continue;
        }
        const selectedData = data.find((item) => item.id === id);

        const q = query(
          collection(firebaseDB, CollectionEnum.PRODUCT_TYPES_RENEW),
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

  const handleAddProductType = async (formData: ProductTypeRenewType) => {
    if (isCreating) return;

    try {
      setIsCreating(true);

      const normalizedType = normalizeType(formData.type);
      const normalizedTitle = String(formData.title || '').trim();

      if (!normalizedType) {
        toast.error('타입 영문 값을 입력해주세요.');
        return;
      }

      if (!normalizedTitle) {
        toast.error('타입 한글 값을 입력해주세요.');
        return;
      }

      const isDuplicatedType = data.some(
        (item) => normalizeType(item.type) === normalizedType,
      );

      if (isDuplicatedType) {
        toast.error('동일한 타입 영문 값이 이미 있습니다.');
        return;
      }

      const id = uuidv4();
      const now = dayjs().toISOString();

      const newData: ProductTypeRenewType = {
        ...formData,
        id,
        type: normalizedType,
        title: normalizedTitle,
        order: Number(formData.order),
        createdAt: now,
        updatedAt: now,
      };

      if (industry) await industryAdminRequest({ action: 'create', entity: 'type', id, data: newData });
      else await addDoc(collection(firebaseDB, CollectionEnum.PRODUCT_TYPES_RENEW), newData);

      setData((prevData) =>
        [...prevData, newData].sort((a, b) => a.order - b.order),
      );

      toast.success('데이터 추가 완료.');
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
        <form css={form} onSubmit={handleSubmit(handleAddProductType)}>
          <Grid template={headerTemplate} isWithPaddingHorizontal={false}>
            <input
              {...register('type', { required: true })}
              placeholder={industry ? "타입 (영문) 예: cafe-bakery" : "타입 (영문) 예: pos"}
            />

            <input
              {...register('title', { required: true })}
              placeholder={industry ? "타입 (한글) 예: 카페/베이커리" : "타입 (한글) 예: 포스"}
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
            <span css={alignLeftLabel}>타입 (영문)</span>
            <span css={alignLeftLabel}>타입 (한글)</span>
            <span>순서</span>
          </Grid>
        </div>

        <ul css={items}>
          {visibleData.map((productType, index) => (
            <li
              key={productType.id}
              css={css`
                ${item};
                ${changedData[productType.id] ? activeItem : ''}
              `}
            >
              <Grid template={tableTemplate}>
                <input
                  type="checkbox"
                  checked={checkedItems.includes(productType.id)}
                  onChange={(event) =>
                    handleCheckboxChange(
                      productType.id,
                      event.target.checked,
                    )
                  }
                  css={checkbox}
                />

                <span>{currentPage * itemsPerPage + index + 1}.</span>

                <input
                  type="text"
                  name="type"
                  defaultValue={productType.type}
                  onChange={(event) =>
                    handleInputChange(event, productType.id)
                  }
                  css={alignLeftInput}
                />

                <input
                  type="text"
                  name="title"
                  defaultValue={productType.title}
                  onChange={(event) =>
                    handleInputChange(event, productType.id)
                  }
                  css={alignLeftInput}
                />

                <input
                  type="number"
                  name="order"
                  defaultValue={productType.order}
                  onChange={(event) =>
                    handleInputChange(event, productType.id)
                  }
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