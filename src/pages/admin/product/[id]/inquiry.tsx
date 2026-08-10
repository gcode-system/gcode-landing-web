import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { ProductRenewType } from '@infrastructure/dtos/product_renew';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminProductInquiry } from '@presentation/features/admin/product/inquiry';

export default function AdminProductInquiryPage({
  session,
  data,
}: {
  session: Session | null;
  data: ProductRenewType;
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminProductInquiry initialData={data} />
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

  const { id } = context.params as { id: string };
  const productSnapshot = await firebaseAdminDB
    .collection(CollectionEnum.PRODUCTS_RENEW)
    .where('id', '==', id)
    .limit(1)
    .get();
  const data = productSnapshot.docs[0]?.data() as ProductRenewType | undefined;

  if (!data) {
    return { notFound: true };
  }

  return {
    props: {
      session,
      data,
    },
  };
};
