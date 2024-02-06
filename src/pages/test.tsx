import Link from 'next/link';
import { BaseLayout } from '@presentation/layout/base';

export default function TestPage() {
  return (
    <BaseLayout>
      <Link href={'/'}>
        <span>Move to Homepage !!!</span>
      </Link>
    </BaseLayout>
  );
}
