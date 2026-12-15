import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { getIndustryTypes } from '@/application/industry/server';
import { ProductTypeRenewType } from '@infrastructure/dtos/product_type_renew';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminProductType } from '@presentation/features/admin/productType';

export default function AdminProductTypePage({
  session,
  data,
}: {
  session: Session | null;
  data: ProductTypeRenewType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminProductType industry initialData={data} />
      </AuthLayout>
    </SessionProvider>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  if (!session || Number((session.user as { role?: number } | undefined)?.role) < 2 || !Number.isFinite(Number((session.user as { role?: number } | undefined)?.role))) {
    return {
      redirect: {
        destination: '/admin/auth',
        permanent: false,
      },
    };
  }

  const data = await getIndustryTypes(true);

  return {
    props: {
      session,
      data,
    },
  };
};
