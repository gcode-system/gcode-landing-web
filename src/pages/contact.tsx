import { BaseLayout } from '@presentation/layout/base';
import { Contact } from '@presentation/features/contact';

export default function ContactPage() {
  return (
    <BaseLayout usePaddingTop={false}>
      <Contact />
    </BaseLayout>
  );
}
