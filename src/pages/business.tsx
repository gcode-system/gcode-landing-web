import { BaseLayout } from '@presentation/layout/base';
import { Business } from '@presentation/features/business';

export default function BusinessPage() {
  return (
    <BaseLayout usePaddingVertical={false}>
      <Business />
    </BaseLayout>
  );
}
