import { COMPANY_NAME } from '@/constants/company';
import { css } from '@emotion/react';
import { HomeAdvantageType, HomeReviewType } from '@infrastructure/dtos/home';
import { Review } from '../review';
import { container, continuationContainer, editorContent, img } from './styles';

const isEmptyEditorContent = (content: string): boolean => {
  const normalized = content.trim();
  return !normalized || normalized === '<p></p>';
};

const hasSplitContentFields = (data: HomeAdvantageType): boolean =>
  data.desktopContentBeforeReview !== undefined ||
  data.desktopContentAfterReview !== undefined ||
  data.mobileContentBeforeReview !== undefined ||
  data.mobileContentAfterReview !== undefined;

const getContentByViewport = (
  current: HomeAdvantageType,
  isMobile: boolean,
): { beforeReview: string; afterReview: string; imageUrl: string } => {
  if (hasSplitContentFields(current)) {
    return {
      beforeReview: isMobile
        ? current.mobileContentBeforeReview ?? ''
        : current.desktopContentBeforeReview ?? '',
      afterReview: isMobile
        ? current.mobileContentAfterReview ?? ''
        : current.desktopContentAfterReview ?? '',
      imageUrl: '',
    };
  }

  if (
    current.desktopContent !== undefined ||
    current.mobileContent !== undefined
  ) {
    return {
      beforeReview: isMobile
        ? current.mobileContent ?? ''
        : current.desktopContent ?? '',
      afterReview: '',
      imageUrl: '',
    };
  }

  if (current.content !== undefined) {
    return {
      beforeReview: current.content,
      afterReview: '',
      imageUrl: '',
    };
  }

  return {
    beforeReview: '',
    afterReview: '',
    imageUrl: isMobile
      ? current.mobileImgUrl || current.desktopImgUrl || ''
      : current.desktopImgUrl || current.mobileImgUrl || '',
  };
};

export function Advantage({
  data,
  isMobile,
  reviewData,
  isReviewVisible,
}: {
  data: HomeAdvantageType[];
  isMobile: boolean;
  reviewData: HomeReviewType[];
  isReviewVisible: boolean;
}): React.ReactNode {
  const current = data[0];
  const shouldShowReview = isReviewVisible && reviewData.length > 0;

  if (!current) {
    return shouldShowReview ? (
      <Review isMobile={isMobile} data={reviewData} />
    ) : null;
  }

  const { beforeReview, afterReview, imageUrl } = getContentByViewport(
    current,
    isMobile,
  );
  const hasBeforeEditorContent = !isEmptyEditorContent(beforeReview);
  const hasAfterEditorContent = !isEmptyEditorContent(afterReview);
  const hasBeforeContent = hasBeforeEditorContent || Boolean(imageUrl);

  if (!hasBeforeContent && !hasAfterEditorContent && !shouldShowReview) {
    return null;
  }

  return (
    <>
      {hasBeforeContent && (
        <section css={container}>
          {hasBeforeEditorContent ? (
            <div
              css={editorContent}
              dangerouslySetInnerHTML={{ __html: beforeReview }}
            />
          ) : (
            <img
              src={imageUrl}
              alt={`${COMPANY_NAME} 주요 안내`}
              css={css`
                ${img};
              `}
            />
          )}
        </section>
      )}

      {shouldShowReview && <Review isMobile={isMobile} data={reviewData} />}

      {hasAfterEditorContent && (
        <section
          css={shouldShowReview || !hasBeforeContent ? container : continuationContainer}
        >
          <div
            css={editorContent}
            dangerouslySetInnerHTML={{ __html: afterReview }}
          />
        </section>
      )}
    </>
  );
}
