import { BaseLayout } from '@presentation/layout/base';
import { Policy } from '@presentation/features/policy';

export default function PrivacyPage() {
  return (
    <BaseLayout usePaddingVertical={false}>
      <Policy />
    </BaseLayout>
  );
}
