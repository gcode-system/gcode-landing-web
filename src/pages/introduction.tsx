import { BaseLayout } from '@presentation/layout/base';
import { Introduction } from '@presentation/features/introduction';

export default function IntroductionPage() {
  return (
    <BaseLayout usePaddingVertical={false}>
      <Introduction />
    </BaseLayout>
  );
}
