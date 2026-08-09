import { COMMON_PAGE_NAMES } from '@/constants/commonPages';
import { CommonPageType } from '@infrastructure/dtos/common_page';
import { InquiryForm } from '@presentation/components/inquiryForm';
import { FadeInContent } from '@presentation/components/fadeInContent';
import {
  answer,
  container,
  faqItem,
  faqItems,
  sectionTitle,
} from './styles';

export function CommonPageSection({
  data,
}: {
  data: CommonPageType;
}): React.ReactNode {
  const sortedFaqs = [...data.faqs].sort((a, b) => a.order - b.order);
  const hasFaqs = sortedFaqs.length > 0;
  const inquiryEnabled = data.inquiryEnabled !== false;
  const pageName = COMMON_PAGE_NAMES[data.pageKey];

  if (!hasFaqs && !inquiryEnabled) {
    return null;
  }

  return (
    <section css={container}>
      <FadeInContent>
        {hasFaqs && (
          <>
            <h2 css={sectionTitle}>{data.faqTitle || 'FAQ'}</h2>

            <div css={faqItems}>
              {sortedFaqs.map((faq) => (
                <details css={faqItem} key={faq.id}>
                  <summary>
                    <span>{faq.question}</span>
                    <svg viewBox="0 0 36 36" aria-hidden="true">
                      <path d="M6.68176 11.7443C7.34077 11.0852 8.40923 11.0852 9.06824 11.7443L18 20.676L26.9318 11.7443C27.5908 11.0852 28.6592 11.0852 29.3182 11.7443C29.9773 12.4033 29.9773 13.4717 29.3182 14.1307L19.1932 24.2557C18.5342 24.9148 17.4658 24.9148 16.8068 24.2557L6.68176 14.1307C6.02275 13.4717 6.02275 12.4033 6.68176 11.7443Z" />
                    </svg>
                  </summary>
                  <p css={answer}>{faq.answer}</p>
                </details>
              ))}
            </div>
          </>
        )}

        {inquiryEnabled && (
          <InquiryForm
            products={data.products}
            productTitle={data.productTitle}
            sourcePage={`/${data.pageKey}`}
            sourcePageName={pageName}
          />
        )}
      </FadeInContent>
    </section>
  );
}
