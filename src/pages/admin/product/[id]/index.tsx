import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { ProductRenewType } from '@infrastructure/dtos/product_renew';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminProductDetail } from '@presentation/features/admin/product/detail';

export default function AdminProductContentPage({
  session,
  data,
}: {
  session: Session | null;
  data: ProductRenewType | null;
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminProductDetail initialData={data} />
      </AuthLayout>
    </SessionProvider>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  switch (true) {
    case !session:
      return {
        redirect: {
          destination: '/admin/auth',
          permanent: false,
        },
      };

    default:
      break;
  }

  const { id } = context.params as { id: string };

  const snapshot = await firebaseAdminDB
    .collection(CollectionEnum.PRODUCTS_RENEW)
    .where('id', '==', id)
    .get();

  const doc = snapshot.docs[0];
  const data = doc ? (doc.data() as ProductRenewType) : null;

  switch (true) {
    case !data:
      return {
        notFound: true,
      };

    default:
      return {
        props: { session, data },
      };
  }
};
