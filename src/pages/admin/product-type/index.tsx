import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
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
        <AdminProductType initialData={data} />
      </AuthLayout>
    </SessionProvider>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  if (!session) {
    return {
      redirect: {
        destination: '/admin/auth',
        permanent: false,
      },
    };
  }

  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.PRODUCT_TYPES_RENEW)
    .orderBy('order', 'asc')
    .get();

  const data = dataRef.docs.map((doc) => doc.data() as ProductTypeRenewType);

  return {
    props: {
      session,
      data,
    },
  };
};
