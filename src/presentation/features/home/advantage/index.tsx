import { COMPANY_NAME } from '@/constants/company';
import { css } from '@emotion/react';
import { HomeAdvantageType } from '@infrastructure/dtos/home';
import { container, editorContent, img } from './styles';

const isEmptyEditorContent = (content: string): boolean => {
  const normalized = content.trim();
  return !normalized || normalized === '<p></p>';
};

export function Advantage({
  data,
  isMobile,
}: {
  data: HomeAdvantageType[];
  isMobile: boolean;
}): React.ReactNode {
  const current = data[0];

  if (!current) return null;

  // 데스크탑/모바일 개별 에디터 데이터가 저장된 경우 현재 viewport에 맞는
  // 콘텐츠 하나만 선택해서 렌더링합니다.
  if (
    current.desktopContent !== undefined ||
    current.mobileContent !== undefined
  ) {
    const content = isMobile
      ? current.mobileContent ?? ''
      : current.desktopContent ?? '';

    if (isEmptyEditorContent(content)) return null;

    return (
      <section css={container}>
        <div
          css={editorContent}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </section>
    );
  }

  // 이전 단일 에디터 데이터는 마이그레이션 전까지 양쪽 화면에 동일하게
  // 노출되도록 유지합니다.
  if (current.content !== undefined) {
    if (isEmptyEditorContent(current.content)) return null;

    return (
      <section css={container}>
        <div
          css={editorContent}
          dangerouslySetInnerHTML={{ __html: current.content }}
        />
      </section>
    );
  }

  // 가장 오래된 PC/모바일 이미지 데이터도 기존 문서가 저장되기 전까지
  // 현재 viewport에 맞는 이미지를 사용합니다.
  const imageUrl = isMobile
    ? current.mobileImgUrl || current.desktopImgUrl
    : current.desktopImgUrl || current.mobileImgUrl;

  if (!imageUrl) return null;

  return (
    <section css={container}>
      <img
        src={imageUrl}
        alt={`${COMPANY_NAME} 주요 안내`}
        css={css`
          ${img};
        `}
      />
    </section>
  );
}
