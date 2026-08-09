import { COMMON_PAGE_NAMES } from '@/constants/commonPages';
import { CommonPageType } from '@infrastructure/dtos/common_page';
import { InquiryForm } from '@presentation/components/inquiryForm';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { CommonPageFaqArea } from './faqArea';
import { container } from './styles';

export { CommonPageFaqArea } from './faqArea';

export function CommonPageSection({
  data,
}: {
  data: CommonPageType;
}): React.ReactNode {
  const hasFaqs = data.faqs.length > 0;
  const inquiryEnabled = data.inquiryEnabled !== false;
  const pageName = COMMON_PAGE_NAMES[data.pageKey];

  if (!hasFaqs && !inquiryEnabled) {
    return null;
  }

  return (
    <section css={container}>
      <FadeInContent>
        <CommonPageFaqArea data={data} />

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
