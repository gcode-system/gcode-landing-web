import { BaseLayout } from '@presentation/layout/base';
import { Review } from '@presentation/features/review';

export default function ReviewPage() {
  return (
    <BaseLayout usePaddingTop={false}>
      <Review />
    </BaseLayout>
  );
}
