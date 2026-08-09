import { ChangeEvent, useMemo, useState } from 'react';
import { css } from '@emotion/react';
import dayjs from 'dayjs';
import { v4 as uuidv4 } from 'uuid';
import { doc, setDoc } from 'firebase/firestore';
import { toast } from 'react-toastify';
import { BeatLoader } from 'react-spinners';
import { firebaseDB } from 'initFirebase';
import { COMMON_PAGE_KEYS, COMMON_PAGE_NAMES } from '@/constants/commonPages';
import {
  CommonPageFaq,
  CommonPageKey,
  CommonPageProduct,
  CommonPageType,
} from '@infrastructure/dtos/common_page';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { palette } from '@presentation/assets/styles/palette';
import {
  addButton,
  card,
  cardHeader,
  container,
  deleteButton,
  field,
  formRow,
  item,
  itemActions,
  itemContent,
  itemOrder,
  items,
  pageButton,
  pageButtons,
  saveButton,
  sectionDescription,
  sectionHeader,
  toggleOption,
  toggleOptions,
} from './styles';

export function AdminCommonPage({
  initialData,
}: {
  initialData: CommonPageType[];
}): React.ReactNode {
  const [data, setData] = useState<CommonPageType[]>(initialData);
  const [selectedPageKey, setSelectedPageKey] =
    useState<CommonPageKey>('product');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const selectedData = useMemo(
    () => data.find((page) => page.pageKey === selectedPageKey),
    [data, selectedPageKey],
  );

  if (!selectedData) {
    return null;
  }

  const updateSelectedData = (
    updater: (current: CommonPageType) => CommonPageType,
  ): void => {
    setData((prev) =>
      prev.map((page) =>
        page.pageKey === selectedPageKey ? updater(page) : page,
      ),
    );
  };

  const handleTextChange = (
    event: ChangeEvent<HTMLInputElement>,
    fieldName: 'faqTitle' | 'productTitle',
  ): void => {
    updateSelectedData((current) => ({
      ...current,
      [fieldName]: event.target.value,
    }));
  };

  const handleInquiryEnabledChange = (enabled: boolean): void => {
    updateSelectedData((current) => ({
      ...current,
      inquiryEnabled: enabled,
    }));
  };

  const addFaq = (): void => {
    const nextOrder =
      selectedData.faqs.reduce((max, faq) => Math.max(max, faq.order), 0) + 1;

    const newFaq: CommonPageFaq = {
      id: uuidv4(),
      question: '',
      answer: '',
      order: nextOrder,
    };

    updateSelectedData((current) => ({
      ...current,
      faqs: [...current.faqs, newFaq],
    }));
  };

  const updateFaq = (
    id: string,
    fieldName: 'question' | 'answer' | 'order',
    value: string,
  ): void => {
    updateSelectedData((current) => ({
      ...current,
      faqs: current.faqs.map((faq) => {
        if (faq.id !== id) return faq;

        if (fieldName === 'order') {
          return { ...faq, order: Number(value) };
        }

        return { ...faq, [fieldName]: value };
      }),
    }));
  };

  const deleteFaq = (id: string): void => {
    updateSelectedData((current) => ({
      ...current,
      faqs: current.faqs.filter((faq) => faq.id !== id),
    }));
  };

  const addProduct = (): void => {
    const nextOrder =
      selectedData.products.reduce(
        (max, product) => Math.max(max, product.order),
        0,
      ) + 1;

    const newProduct: CommonPageProduct = {
      id: uuidv4(),
      label: '',
      order: nextOrder,
    };

    updateSelectedData((current) => ({
      ...current,
      products: [...current.products, newProduct],
    }));
  };

  const updateProduct = (
    id: string,
    fieldName: 'label' | 'order',
    value: string,
  ): void => {
    updateSelectedData((current) => ({
      ...current,
      products: current.products.map((product) => {
        if (product.id !== id) return product;

        if (fieldName === 'order') {
          return { ...product, order: Number(value) };
        }

        return { ...product, label: value };
      }),
    }));
  };

  const deleteProduct = (id: string): void => {
    updateSelectedData((current) => ({
      ...current,
      products: current.products.filter((product) => product.id !== id),
    }));
  };

  const handleSave = async (): Promise<void> => {
    if (isSaving) return;

    const hasInvalidFaq = selectedData.faqs.some(
      (faq) => !faq.question.trim() || !faq.answer.trim(),
    );
    const hasInvalidProduct =
      selectedData.inquiryEnabled &&
      selectedData.products.some((product) => !product.label.trim());

    if (selectedData.faqs.length > 0 && !selectedData.faqTitle.trim()) {
      toast.error('FAQ 제목을 입력해주세요.');
      return;
    }

    if (
      selectedData.inquiryEnabled &&
      selectedData.products.length > 0 &&
      !selectedData.productTitle.trim()
    ) {
      toast.error('상품 선택 영역 제목을 입력해주세요.');
      return;
    }

    if (hasInvalidFaq) {
      toast.error('질문과 답변이 비어있는 FAQ 항목이 있습니다.');
      return;
    }

    if (hasInvalidProduct) {
      toast.error('상품명이 비어있는 항목이 있습니다.');
      return;
    }

    setIsSaving(true);

    try {
      const now = dayjs().toISOString();
      const saveData: CommonPageType = {
        ...selectedData,
        faqTitle: selectedData.faqTitle.trim(),
        productTitle: selectedData.productTitle.trim(),
        faqs: selectedData.faqs
          .map((faq) => ({
            ...faq,
            question: faq.question.trim(),
            answer: faq.answer.trim(),
            order: Number(faq.order),
          }))
          .sort((a, b) => a.order - b.order),
        products: selectedData.products
          .map((product) => ({
            ...product,
            label: product.label.trim(),
            order: Number(product.order),
          }))
          .sort((a, b) => a.order - b.order),
        createdAt: selectedData.createdAt || now,
        updatedAt: now,
      };

      await setDoc(
        doc(firebaseDB, CollectionEnum.COMMON_PAGES, selectedPageKey),
        saveData,
      );

      updateSelectedData(() => saveData);
      toast.success(`${COMMON_PAGE_NAMES[selectedPageKey]} 공통영역 저장 완료.`);
    } catch (error) {
      console.error('[공통페이지 저장 실패]', error);
      toast.error('공통페이지 저장에 실패했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  const sortedFaqs = [...selectedData.faqs].sort((a, b) => a.order - b.order);
  const sortedProducts = [...selectedData.products].sort(
    (a, b) => a.order - b.order,
  );

  return (
    <div css={container}>
      <div css={pageButtons}>
        {COMMON_PAGE_KEYS.map((pageKey) => (
          <button
            key={pageKey}
            type="button"
            onClick={() => setSelectedPageKey(pageKey)}
            css={css`
              ${pageButton};
              ${pageKey === selectedPageKey
                ? 'background: #2d5af0; color: #ffffff; border-color: #2d5af0;'
                : ''}
            `}
          >
            {COMMON_PAGE_NAMES[pageKey]}
          </button>
        ))}
      </div>

      <div css={card}>
        <div css={cardHeader}>
          <div>
            <h2>FAQ 관리</h2>
            <p css={sectionDescription}>
              질문을 누르면 답변이 펼쳐지는 아코디언 영역입니다.
            </p>
          </div>

          <button type="button" css={addButton} onClick={addFaq}>
            FAQ 추가
          </button>
        </div>

        <div css={formRow}>
          <label>영역 제목</label>
          <input
            value={selectedData.faqTitle}
            onChange={(event) => handleTextChange(event, 'faqTitle')}
            placeholder="예: FAQ"
          />
        </div>

        <div css={items}>
          {sortedFaqs.map((faq) => (
            <div css={item} key={faq.id}>
              <div css={itemOrder}>
                <label>순서</label>
                <input
                  type="number"
                  value={faq.order}
                  min={0}
                  onChange={(event) =>
                    updateFaq(faq.id, 'order', event.target.value)
                  }
                />
              </div>

              <div css={itemContent}>
                <div css={field}>
                  <label>질문</label>
                  <input
                    value={faq.question}
                    onChange={(event) =>
                      updateFaq(faq.id, 'question', event.target.value)
                    }
                    placeholder="질문을 입력해주세요."
                  />
                </div>

                <div css={field}>
                  <label>답변</label>
                  <textarea
                    value={faq.answer}
                    onChange={(event) =>
                      updateFaq(faq.id, 'answer', event.target.value)
                    }
                    placeholder="답변을 입력해주세요."
                    rows={4}
                  />
                </div>
              </div>

              <div css={itemActions}>
                <button
                  type="button"
                  css={deleteButton}
                  onClick={() => deleteFaq(faq.id)}
                >
                  삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div css={card}>
        <div css={cardHeader}>
          <div>
            <h2>문의 상품 관리</h2>
            <p css={sectionDescription}>
              페이지별 문의 상품 영역 제목과 라디오 버튼 항목을 관리합니다.
            </p>
          </div>

          <button type="button" css={addButton} onClick={addProduct}>
            상품 추가
          </button>
        </div>

        <div css={formRow}>
          <label>문의 폼 사용 여부</label>
          <div css={toggleOptions}>
            <label css={toggleOption}>
              <input
                type="radio"
                name={`${selectedPageKey}-inquiry-enabled`}
                checked={selectedData.inquiryEnabled}
                onChange={() => handleInquiryEnabledChange(true)}
              />
              <span>사용</span>
            </label>

            <label css={toggleOption}>
              <input
                type="radio"
                name={`${selectedPageKey}-inquiry-enabled`}
                checked={!selectedData.inquiryEnabled}
                onChange={() => handleInquiryEnabledChange(false)}
              />
              <span>사용 안 함</span>
            </label>
          </div>
        </div>

        <div css={formRow}>
          <label>문의 상품 영역 제목</label>
          <input
            value={selectedData.productTitle}
            onChange={(event) => handleTextChange(event, 'productTitle')}
            placeholder="예: 문의 상품 선택"
          />
        </div>

        <div css={items}>
          {sortedProducts.map((product) => (
            <div css={item} key={product.id}>
              <div css={itemOrder}>
                <label>순서</label>
                <input
                  type="number"
                  value={product.order}
                  min={0}
                  onChange={(event) =>
                    updateProduct(product.id, 'order', event.target.value)
                  }
                />
              </div>

              <div css={itemContent}>
                <div css={field}>
                  <label>상품/카테고리명</label>
                  <input
                    value={product.label}
                    onChange={(event) =>
                      updateProduct(product.id, 'label', event.target.value)
                    }
                    placeholder="예: POS, 카드단말기, 테이블오더"
                  />
                </div>
              </div>

              <div css={itemActions}>
                <button
                  type="button"
                  css={deleteButton}
                  onClick={() => deleteProduct(product.id)}
                >
                  삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div css={sectionHeader}>
        <span>
          현재 선택: <b>{COMMON_PAGE_NAMES[selectedPageKey]}</b>
        </span>

        <button type="button" css={saveButton} onClick={handleSave}>
          {isSaving ? (
            <BeatLoader margin={2.2} size={5} color={palette.white} />
          ) : (
            '저장하기'
          )}
        </button>
      </div>
    </div>
  );
}
