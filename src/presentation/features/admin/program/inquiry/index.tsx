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
  ProgramInquiryProgramType,
  ProgramRenewTypes,
} from '@infrastructure/dtos/program_renew';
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
} from '../../product/settings/styles';

const createInitialInquiryPrograms = (
  program: ProgramRenewTypes,
): ProgramInquiryProgramType[] => {
  if ((program.inquiryPrograms || []).length > 0) {
    return [...(program.inquiryPrograms || [])].sort((a, b) => a.order - b.order);
  }

  return (program.inquiryOptions || [])
    .map((value, index) => ({
      id: uuidv4(),
      name: String(value || '').trim(),
      order: index + 1,
    }))
    .filter((item) => item.name);
};

export function AdminProgramInquiry({
  initialData,
}: {
  initialData: ProgramRenewTypes;
}): React.ReactNode {
  const initialInquiryPrograms = useMemo(
    () => createInitialInquiryPrograms(initialData),
    [initialData],
  );
  const [inquiryEnabled, setInquiryEnabled] = useState(
    initialData.inquiryEnabled !== false,
  );
  const [inquiryPrograms, setInquiryPrograms] = useState<
    ProgramInquiryProgramType[]
  >(initialInquiryPrograms);
  const [isSaving, setIsSaving] = useState(false);

  const addInquiryProgram = (): void => {
    const nextOrder =
      inquiryPrograms.reduce((max, item) => Math.max(max, item.order), 0) + 1;

    setInquiryPrograms((prev) => [
      ...prev,
      {
        id: uuidv4(),
        name: '',
        order: nextOrder,
      },
    ]);
  };

  const updateInquiryProgram = (
    id: string,
    fieldName: 'name' | 'order',
    value: string,
  ): void => {
    setInquiryPrograms((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        return fieldName === 'order'
          ? { ...item, order: Number(value) }
          : { ...item, name: value };
      }),
    );
  };

  const deleteInquiryProgram = (id: string): void => {
    setInquiryPrograms((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSave = async (): Promise<void> => {
    if (isSaving) return;

    const normalizedInquiryPrograms = inquiryPrograms
      .map((item) => ({
        ...item,
        name: item.name.trim(),
        order: Number(item.order),
      }))
      .sort((a, b) => a.order - b.order);

    if (
      inquiryEnabled &&
      normalizedInquiryPrograms.some((item) => !item.name)
    ) {
      toast.error('프로그램명이 비어있는 하위 프로그램이 있습니다.');
      return;
    }

    const normalizedNames = normalizedInquiryPrograms.map((item) => item.name);
    if (new Set(normalizedNames).size !== normalizedNames.length) {
      toast.error('같은 이름의 하위 프로그램이 중복되어 있습니다.');
      return;
    }

    setIsSaving(true);

    try {
      const q = query(
        collection(firebaseDB, CollectionEnum.PROGRAMS_RENEW),
        where('id', '==', initialData.id),
      );
      const snapshot = await getDocs(q);
      const programRef = snapshot.docs[0]?.ref;

      if (!programRef) {
        toast.error('프로그램 정보를 찾지 못했습니다.');
        return;
      }

      await updateDoc(programRef, {
        inquiryEnabled,
        inquiryPrograms: normalizedInquiryPrograms,
        inquiryOptions: deleteField(),
        inquiryProgramIds: deleteField(),
        updatedAt: dayjs().toISOString(),
      });

      setInquiryPrograms(normalizedInquiryPrograms);
      toast.success(`${initialData.name} 문의 상품이 저장되었습니다.`);
    } catch (error) {
      console.error('[프로그램별 문의 상품 저장 실패]', error);
      toast.error('문의 상품 저장에 실패했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  const sortedInquiryPrograms = [...inquiryPrograms].sort(
    (a, b) => a.order - b.order,
  );

  return (
    <div css={container}>
      <div css={header}>
        <section>
          <Link href="/admin/program" aria-label="프로그램소개로 돌아가기">
            <ChevronLeft />
          </Link>
          <h1>{initialData.name} · 문의 상품 관리</h1>
        </section>
      </div>

      <div css={card}>
        <div css={cardHeader}>
          <div>
            <h2>하위 프로그램 관리</h2>
            <p css={description}>
              {initialData.name} 상세 모달의 문의하기 폼에서 선택할 하위 프로그램을
              직접 추가하거나 삭제할 수 있습니다. 고객은 등록된 하위 프로그램 중
              하나를 라디오 버튼으로 선택한 뒤 문의를 남기게 됩니다.
            </p>
          </div>

          <button type="button" css={addButton} onClick={addInquiryProgram}>
            하위 프로그램 추가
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
          {sortedInquiryPrograms.map((inquiryProgram) => (
            <div css={item} key={inquiryProgram.id}>
              <div css={itemOrder}>
                <label>순서</label>
                <input
                  type="number"
                  min={0}
                  value={inquiryProgram.order}
                  disabled={!inquiryEnabled}
                  onChange={(event) =>
                    updateInquiryProgram(
                      inquiryProgram.id,
                      'order',
                      event.target.value,
                    )
                  }
                />
              </div>

              <div css={itemContent}>
                <div css={field}>
                  <label htmlFor={`inquiry-program-${inquiryProgram.id}`}>
                    하위 프로그램명
                  </label>
                  <input
                    id={`inquiry-program-${inquiryProgram.id}`}
                    type="text"
                    value={inquiryProgram.name}
                    disabled={!inquiryEnabled}
                    onChange={(event) =>
                      updateInquiryProgram(
                        inquiryProgram.id,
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
                onClick={() => deleteInquiryProgram(inquiryProgram.id)}
                disabled={!inquiryEnabled}
              >
                삭제
              </button>
            </div>
          ))}
        </div>

        <div css={selectedInfo}>
          <b>모달에 표시될 하위 프로그램:</b>{' '}
          {sortedInquiryPrograms.length > 0
            ? sortedInquiryPrograms
                .map((item) => item.name.trim())
                .filter(Boolean)
                .join(', ') || '등록된 하위 프로그램 없음'
            : '등록된 하위 프로그램 없음'}
        </div>
      </div>

      <div css={saveBar}>
        <b>프로그램별 문의 상품 설정</b>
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
