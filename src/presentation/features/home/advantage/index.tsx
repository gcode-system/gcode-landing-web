import { COMPANY_NAME } from '@/constants/company';
import { css } from '@emotion/react';
import { HomeAdvantageType } from '@infrastructure/dtos/home';
import {
  container,
  desktopImg,
  editorContent,
  img,
  mobileImg,
} from './styles';

export function Advantage({
  data,
}: {
  data: HomeAdvantageType[];
}): React.ReactNode {
  const current = data[0];

  if (!current) return null;

  // content 필드가 존재하면 새 에디터 방식을 사용합니다.
  // 기존 문서에는 content 필드가 없으므로 첫 저장 전까지 예전 PC/모바일
  // 이미지 노출 방식을 그대로 유지합니다.
  if (current.content !== undefined) {
    const content = current.content.trim();

    if (!content || content === '<p></p>') return null;

    return (
      <section css={container}>
        <div
          css={editorContent}
          dangerouslySetInnerHTML={{ __html: current.content }}
        />
      </section>
    );
  }

  if (!current.desktopImgUrl && !current.mobileImgUrl) return null;

  return (
    <section css={container}>
      {current.desktopImgUrl && (
        <img
          src={current.desktopImgUrl}
          alt={`${COMPANY_NAME} 주요 안내`}
          css={css`
            ${img};
            ${desktopImg};
          `}
        />
      )}

      {(current.mobileImgUrl || current.desktopImgUrl) && (
        <img
          src={current.mobileImgUrl || current.desktopImgUrl}
          alt={`${COMPANY_NAME} 주요 안내`}
          css={css`
            ${img};
            ${mobileImg};
          `}
        />
      )}
    </section>
  );
}
