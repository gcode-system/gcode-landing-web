import { industryAdminRequest } from '@/application/industry/adminClient';
import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import {
  collection,
  deleteField,
  getDocs,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { BeatLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

import {
  ProductInquiryProductType,
  ProductRenewType,
} from '@infrastructure/dtos/product_renew';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { firebaseDB } from 'initFirebase';
import {
  addButton,
  card,
  cardHeader,
  container,
  deleteButton,
  description,
  field,
  formRow,
  header,
  item,
  itemContent,
  itemOrder,
  items,
  saveBar,
  saveButton,
  selectedInfo,
  toggleOption,
  toggleOptions,
} from '../settings/styles';

const createInitialInquiryProducts = (
  product: ProductRenewType,
): ProductInquiryProductType[] => {
  if ((product.inquiryProducts || []).length > 0) {
    return [...(product.inquiryProducts || [])].sort((a, b) => a.order - b.order);
  }

  return (product.inquiryOptions || [])
    .map((value, index) => ({
      id: uuidv4(),
      name: String(value || '').trim(),
      order: index + 1,
    }))
    .filter((item) => item.name);
};

export function AdminProductInquiry({
  initialData,
  industry = false,
}: {
  industry?: boolean;
  initialData: ProductRenewType;
}): React.ReactNode {
  const initialInquiryProducts = useMemo(
    () => createInitialInquiryProducts(initialData),
    [initialData],
  );
  const [inquiryEnabled, setInquiryEnabled] = useState(
    initialData.inquiryEnabled !== false,
  );
  const [inquiryProducts, setInquiryProducts] = useState<
    ProductInquiryProductType[]
  >(initialInquiryProducts);
  const [isSaving, setIsSaving] = useState(false);

  const addInquiryProduct = (): void => {
    const nextOrder =
      inquiryProducts.reduce((max, item) => Math.max(max, item.order), 0) + 1;

    setInquiryProducts((prev) => [
      ...prev,
      {
        id: uuidv4(),
        name: '',
        order: nextOrder,
      },
    ]);
  };

  const updateInquiryProduct = (
    id: string,
    fieldName: 'name' | 'order',
    value: string,
  ): void => {
    setInquiryProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        return fieldName === 'order'
          ? { ...item, order: Number(value) }
          : { ...item, name: value };
      }),
    );
  };

  const deleteInquiryProduct = (id: string): void => {
    setInquiryProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSave = async (): Promise<void> => {
    if (isSaving) return;

    const normalizedInquiryProducts = inquiryProducts
      .map((item) => ({
        ...item,
        name: item.name.trim(),
        order: Number(item.order),
      }))
      .sort((a, b) => a.order - b.order);

    if (
      inquiryEnabled &&
      normalizedInquiryProducts.some((item) => !item.name)
    ) {
      toast.error('제품명이 비어있는 하위 제품이 있습니다.');
      return;
    }

    const normalizedNames = normalizedInquiryProducts.map((item) => item.name);
    if (new Set(normalizedNames).size !== normalizedNames.length) {
      toast.error('같은 이름의 하위 제품이 중복되어 있습니다.');
      return;
    }

    setIsSaving(true);

    try {
      if (industry) await industryAdminRequest({ action: 'inquiry', entity: 'card', id: initialData.id, data: { inquiryEnabled, inquiryProducts: normalizedInquiryProducts } });
      else {
      const q = query(
        collection(firebaseDB, CollectionEnum.PRODUCTS_RENEW),
        where('id', '==', initialData.id),
      );
      const snapshot = await getDocs(q);
      const productRef = snapshot.docs[0]?.ref;

      if (!productRef) {
        toast.error('제품 정보를 찾지 못했습니다.');
        return;
      }

      await updateDoc(productRef, {
        inquiryEnabled,
        inquiryProducts: normalizedInquiryProducts,
        inquiryOptions: deleteField(),
        inquiryProductIds: deleteField(),
        updatedAt: dayjs().toISOString(),
      });
      }

      setInquiryProducts(normalizedInquiryProducts);
      toast.success(`${initialData.name} 문의 상품이 저장되었습니다.`);
    } catch (error) {
      console.error('[제품별 문의 상품 저장 실패]', error);
      toast.error('문의 상품 저장에 실패했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  const sortedInquiryProducts = [...inquiryProducts].sort(
    (a, b) => a.order - b.order,
  );

  return (
    <div css={container}>
      <div css={header}>
        <section>
          <Link href={industry ? "/admin/industry" : "/admin/product"} aria-label={industry ? "업종소개로 돌아가기" : "제품소개로 돌아가기"}>
            <ChevronLeft />
          </Link>
          <h1>{initialData.name} · 문의 상품 관리</h1>
        </section>
      </div>

      <div css={card}>
        <div css={cardHeader}>
          <div>
            <h2>하위 제품 관리</h2>
            <p css={description}>
              {initialData.name} 상세 모달의 문의하기 폼에서 선택할 하위 제품을
              직접 추가하거나 삭제할 수 있습니다. 고객은 등록된 하위 제품 중
              하나를 라디오 버튼으로 선택한 뒤 문의를 남기게 됩니다.
            </p>
          </div>

          <button type="button" css={addButton} onClick={addInquiryProduct}>
            하위 제품 추가
          </button>
        </div>

        <div css={formRow}>
          <label>문의 폼 사용 여부</label>
          <div css={toggleOptions}>
            <label css={toggleOption}>
              <input
                type="radio"
                name="inquiry-enabled"
                checked={inquiryEnabled}
                onChange={() => setInquiryEnabled(true)}
              />
              <span>사용</span>
            </label>

            <label css={toggleOption}>
              <input
                type="radio"
                name="inquiry-enabled"
                checked={!inquiryEnabled}
                onChange={() => setInquiryEnabled(false)}
              />
              <span>사용 안 함</span>
            </label>
          </div>
        </div>

        <div css={items}>
          {sortedInquiryProducts.map((inquiryProduct) => (
            <div css={item} key={inquiryProduct.id}>
              <div css={itemOrder}>
                <label>순서</label>
                <input
                  type="number"
                  min={0}
                  value={inquiryProduct.order}
                  disabled={!inquiryEnabled}
                  onChange={(event) =>
                    updateInquiryProduct(
                      inquiryProduct.id,
                      'order',
                      event.target.value,
                    )
                  }
                />
              </div>

              <div css={itemContent}>
                <div css={field}>
                  <label htmlFor={`inquiry-product-${inquiryProduct.id}`}>
                    하위 제품명
                  </label>
                  <input
                    id={`inquiry-product-${inquiryProduct.id}`}
                    type="text"
                    value={inquiryProduct.name}
                    disabled={!inquiryEnabled}
                    onChange={(event) =>
                      updateInquiryProduct(
                        inquiryProduct.id,
                        'name',
                        event.target.value,
                      )
                    }
                    placeholder={`예: ${initialData.name}-1`}
                  />
                </div>
              </div>

              <button
                type="button"
                css={deleteButton}
                onClick={() => deleteInquiryProduct(inquiryProduct.id)}
                disabled={!inquiryEnabled}
              >
                삭제
              </button>
            </div>
          ))}
        </div>

        <div css={selectedInfo}>
          <b>모달에 표시될 하위 제품:</b>{' '}
          {sortedInquiryProducts.length > 0
            ? sortedInquiryProducts
                .map((item) => item.name.trim())
                .filter(Boolean)
                .join(', ') || '등록된 하위 제품 없음'
            : '등록된 하위 제품 없음'}
        </div>
      </div>

      <div css={saveBar}>
        <b>제품별 문의 상품 설정</b>
        <button
          type="button"
          css={saveButton}
          onClick={handleSave}
          disabled={isSaving}
        >
          {isSaving ? (
            <BeatLoader margin={2.2} size={5} color="#ffffff" />
          ) : (
            '저장하기'
          )}
        </button>
      </div>
    </div>
  );
}
