import { BaseLayout } from '@presentation/layout/base';
import { FAQ } from '@presentation/features/faq';

export default function FAQPage() {
  return (
    <BaseLayout usePaddingTop={false}>
      <FAQ />
    </BaseLayout>
  );
}
