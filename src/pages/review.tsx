import { BaseLayout } from '@presentation/layout/base';
import { Review } from '@presentation/features/review';

export default function ReviewPage() {
  return (
    <BaseLayout usePaddingVertical={false}>
      <Review />
    </BaseLayout>
  );
}
