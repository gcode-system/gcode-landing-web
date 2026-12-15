import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { getIndustries, getIndustryTypes } from '@/application/industry/server';
import { ProductRenewType } from '@infrastructure/dtos/product_renew';
import { ProductTypeRenewType } from '@infrastructure/dtos/product_type_renew';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminProduct } from '@presentation/features/admin/product';

export default function AdminProductPage({
  session,
  data,
  productTypesData,
}: {
  session: Session | null;
  data: ProductRenewType[];
  productTypesData: ProductTypeRenewType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminProduct
          industry
          initialData={data}
          productTypesData={productTypesData}
        />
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

  const [data, productTypesData] = await Promise.all([getIndustries(), getIndustryTypes(true)]);

  return {
    props: {
      session,
      data,
      productTypesData,
    },
  };
};