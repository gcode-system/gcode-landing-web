import { industryAdminRequest } from '@/application/industry/adminClient';
import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { collection, getDocs, query, updateDoc, where } from 'firebase/firestore';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { BeatLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

import { ProductFaqType, ProductRenewType } from '@infrastructure/dtos/product_renew';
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
} from '../settings/styles';

export function AdminProductFaq({
  initialData,
  industry = false,
}: {
  industry?: boolean;
  initialData: ProductRenewType;
}): React.ReactNode {
  const initialFaqs = useMemo(
    () => [...(initialData.faqs || [])].sort((a, b) => a.order - b.order),
    [initialData.faqs],
  );
  const [faqTitle, setFaqTitle] = useState(initialData.faqTitle || 'FAQ');
  const [faqs, setFaqs] = useState<ProductFaqType[]>(initialFaqs);
  const [isSaving, setIsSaving] = useState(false);

  const addFaq = (): void => {
    const nextOrder = faqs.reduce((max, faq) => Math.max(max, faq.order), 0) + 1;

    setFaqs((prev) => [
      ...prev,
      {
        id: uuidv4(),
        question: '',
        answer: '',
        order: nextOrder,
      },
    ]);
  };

  const updateFaq = (
    id: string,
    fieldName: 'question' | 'answer' | 'order',
    value: string,
  ): void => {
    setFaqs((prev) =>
      prev.map((faq) => {
        if (faq.id !== id) return faq;

        return fieldName === 'order'
          ? { ...faq, order: Number(value) }
          : { ...faq, [fieldName]: value };
      }),
    );
  };

  const deleteFaq = (id: string): void => {
    setFaqs((prev) => prev.filter((faq) => faq.id !== id));
  };

  const handleSave = async (): Promise<void> => {
    if (isSaving) return;

    const normalizedTitle = faqTitle.trim() || 'FAQ';
    const normalizedFaqs = faqs
      .map((faq) => ({
        ...faq,
        question: faq.question.trim(),
        answer: faq.answer.trim(),
        order: Number(faq.order),
      }))
      .sort((a, b) => a.order - b.order);

    if (
      normalizedFaqs.some((faq) => !faq.question.trim() || !faq.answer.trim())
    ) {
      toast.error('질문과 답변이 비어있는 FAQ 항목이 있습니다.');
      return;
    }

    setIsSaving(true);

    try {
      if (industry) await industryAdminRequest({ action: 'faq', entity: 'card', id: initialData.id, data: { faqTitle: normalizedTitle, faqs: normalizedFaqs } });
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
        faqTitle: normalizedTitle,
        faqs: normalizedFaqs,
        updatedAt: dayjs().toISOString(),
      });
      }

      setFaqTitle(normalizedTitle);
      setFaqs(normalizedFaqs);
      toast.success(`${initialData.name} FAQ가 저장되었습니다.`);
    } catch (error) {
      console.error('[제품 FAQ 저장 실패]', error);
      toast.error('FAQ 저장에 실패했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  const sortedFaqs = [...faqs].sort((a, b) => a.order - b.order);

  return (
    <div css={container}>
      <div css={header}>
        <section>
          <Link href={industry ? "/admin/industry" : "/admin/product"} aria-label={industry ? "업종소개로 돌아가기" : "제품소개로 돌아가기"}>
            <ChevronLeft />
          </Link>
          <h1>{initialData.name} · FAQ 관리</h1>
        </section>
      </div>

      <div css={card}>
        <div css={cardHeader}>
          <div>
            <h2>FAQ 관리</h2>
            <p css={description}>
              이 제품의 상세 화면에서 질문을 누르면 답변이 펼쳐집니다.
            </p>
          </div>

          <button type="button" css={addButton} onClick={addFaq}>
            FAQ 추가
          </button>
        </div>

        <div css={formRow}>
          <label htmlFor="faq-title">FAQ 영역 제목</label>
          <input
            id="faq-title"
            value={faqTitle}
            onChange={(event) => setFaqTitle(event.target.value)}
            placeholder="FAQ"
          />
        </div>

        <div css={items}>
          {sortedFaqs.map((faq) => (
            <div css={item} key={faq.id}>
              <div css={itemOrder}>
                <label>순서</label>
                <input
                  type="number"
                  min={0}
                  value={faq.order}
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
                    rows={5}
                    value={faq.answer}
                    onChange={(event) =>
                      updateFaq(faq.id, 'answer', event.target.value)
                    }
                    placeholder="답변을 입력해주세요."
                  />
                </div>
              </div>

              <button
                type="button"
                css={deleteButton}
                onClick={() => deleteFaq(faq.id)}
              >
                삭제
              </button>
            </div>
          ))}
        </div>
      </div>

      <div css={saveBar}>
        <b>제품별 FAQ 설정</b>
        <button type="button" css={saveButton} onClick={handleSave} disabled={isSaving}>
          {isSaving ? <BeatLoader margin={2.2} size={5} color="#ffffff" /> : '저장하기'}
        </button>
      </div>
    </div>
  );
}
