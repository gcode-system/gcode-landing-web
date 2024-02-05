import Link from 'next/link';
import { BaseLayout } from '@presentation/layout/base';

export default function TestPage(): React.ReactNode {
  return (
    <BaseLayout>
      <Link href={`/`}>Go to Home Page !!!</Link>
    </BaseLayout>
  );
}
