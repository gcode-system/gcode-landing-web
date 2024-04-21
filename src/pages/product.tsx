import { useRouter } from 'next/router';
import { BaseLayout } from '@presentation/layout/base';
import { Product } from '@presentation/features/product';

export default function ProductPage() {
  const router = useRouter();
  const { type } = router.query;
  const validatedType = typeof type === 'string' ? type : 'pos';

  return (
    <BaseLayout usePaddingTop={false}>
      <Product type={validatedType} />
    </BaseLayout>
  );
}
