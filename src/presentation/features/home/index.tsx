import { BaseLayout } from '@presentation/layout/base';
import { Inner } from '@presentation/components/inner';

export function Home(): React.ReactNode {
  return (
    <BaseLayout>
      <Inner>
        <h1>This is Home Page !!!</h1>
      </Inner>
    </BaseLayout>
  );
}
