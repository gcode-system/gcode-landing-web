import { css } from '@emotion/react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import type { ParsedUrlQueryInput } from 'querystring';
import { useEffect, useMemo, useState } from 'react';
import { TitleType } from '@infrastructure/dtos/common';
import { ProgramRenewTypes } from '@/infrastructure/dtos/program_renew';
import { ProgramTypeRenewType } from '@/infrastructure/dtos/program_type_renew';
import { Empty } from '@presentation/components/empty';
import { ProductFaq } from '@presentation/features/product/faq';
import { ProgramInquiry } from './inquiry';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { Title } from '@presentation/components/title';
import {
  activeTypeButton, categoryBackButton, categoryInfo, categoryTitle,
  childBadge, container, item, itemPlaceholder, items, modal, modalButton, modalButtons,
  modalCloseButton, modalContent, modalInner, typeButton, types,
} from '../product/styles';
import {
  programChildren, programEditorHtml, programMatchesQuery, programName,
  programParent, programQueryKey, programRoots, programThumbnail,
  programTypeOptions,
} from './model';

const queryString = (value: string | string[] | undefined) =>
  typeof value === 'string' ? value : '';

export function Program({ type, title, data, programTypesData }: {
  type: string;
  title: TitleType;
  data: ProgramRenewTypes[];
  programTypesData: ProgramTypeRenewType[];
}): React.ReactNode {
  const router = useRouter();
  const sortedData = useMemo(() => [...data].sort((a, b) => a.order - b.order), [data]);
  const options = useMemo(
    () => programTypeOptions(sortedData, programTypesData),
    [sortedData, programTypesData],
  );
  const selectedType = queryString(router.query.type) || type || options[0]?.type || 'food';
  const categoryKey = queryString(router.query.category);
  const detailKey = queryString(router.query.program);
  const roots = useMemo(() => programRoots(sortedData, selectedType), [sortedData, selectedType]);
  const selectedCategory = roots.find((root) => programMatchesQuery(root, categoryKey)) || null;
  const visiblePrograms = selectedCategory
    ? programChildren(sortedData, selectedCategory)
    : roots;
  const selectedProgram = detailKey
    ? sortedData.find((program) => program.type === selectedType &&
        programMatchesQuery(program, detailKey) &&
        (!selectedCategory || programChildren([program], selectedCategory).length > 0)) || null
    : null;

  const navigate = (query: ParsedUrlQueryInput) => {
    void router.push({ pathname: '/program', query }, undefined, { shallow: true, scroll: false });
  };
  const openCard = (program: ProgramRenewTypes) => {
    if (programChildren(sortedData, program).length > 0) {
      navigate({ type: program.type, category: programQueryKey(program) });
      return;
    }
    const parent = programParent(sortedData, program);
    navigate({
      type: program.type,
      ...(parent ? { category: programQueryKey(parent) } : {}),
      program: programQueryKey(program),
    });
  };
  const closeModal = () => {
    navigate({ type: selectedType, ...(categoryKey ? { category: categoryKey } : {}) });
  };
  useEffect(() => {
    if (!selectedProgram) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
    };
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  // Route query is intentionally captured for the currently opened item.
  }, [selectedProgram?.id]);

  return (
    <>
      <div css={container}>
        {title && <Title pageTitle={title.pageTitle} title_1={title.title_1} title_2={title.title_2} />}
        <FadeInContent>
          {options.length > 0 && (
            <div css={types}>
              {options.map((option) => (
                <Link
                  key={option.type}
                  href={{ pathname: '/program', query: { type: option.type } }}
                  css={css`${typeButton}; ${selectedType === option.type ? activeTypeButton : ''};`}
                >
                  <span>{option.title}</span>
                </Link>
              ))}
            </div>
          )}
          {selectedCategory && (
            <div css={categoryInfo}>
              <button type="button" css={categoryBackButton} onClick={() => navigate({ type: selectedType })}>
                ← {options.find((option) => option.type === selectedType)?.title || '프로그램'} 전체보기
              </button>
              <div css={categoryTitle}>
                <h2>{programName(selectedCategory)}</h2>
                <p>{selectedCategory.desc}</p>
              </div>
            </div>
          )}
          {visiblePrograms.length ? (
            <div css={items(false)}>
              {visiblePrograms.map((program) => {
                const childrenCount = programChildren(sortedData, program).length;
                const thumbnail = programThumbnail(program);
                return (
                  <button key={program.id} type="button" css={item} onClick={() => openCard(program)}>
                    {thumbnail ? <img src={thumbnail} alt={programName(program)} /> : (
                      <div css={itemPlaceholder} aria-hidden="true" />
                    )}
                    <h1>{programName(program)}</h1>
                    {program.desc && <p>{program.desc}</p>}
                    {childrenCount > 0 && <span css={childBadge}>하위 프로그램 {childrenCount}개</span>}
                  </button>
                );
              })}
            </div>
          ) : <Empty message="등록된 프로그램이 없습니다." />}
        </FadeInContent>
      </div>
      {selectedProgram && (
        <div css={modal} onClick={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
          <div css={modalInner} role="dialog" aria-modal="true" aria-label={programName(selectedProgram)}>
            <div css={modalContent}>
              <div className="tiptap ProseMirror readonly detail-content" dangerouslySetInnerHTML={{ __html: programEditorHtml(selectedProgram) }} />
              <ProductFaq title={selectedProgram.faqTitle} faqs={selectedProgram.faqs} />
              <ProgramInquiry program={selectedProgram} />
            </div>
            <div css={modalButtons}>
              <button type="button" css={css`${modalButton};${modalCloseButton};`} onClick={closeModal}>닫기</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
