import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { ProductType } from '@infrastructure/dtos/product';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminProduct } from '@presentation/features/admin/product';

export default function AdminProductPage({
  session,
  data,
}: {
  session: Session | null;
  data: ProductType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminProduct initialData={data} />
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
    .collection(CollectionEnum.PRODUCTS)
    .orderBy('order', 'asc')
    .get();
  const data = dataRef.docs.map((doc) => doc.data() as ProductType);

  return {
    props: { session, data },
  };
};
