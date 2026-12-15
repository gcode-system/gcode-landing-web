import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { INDUSTRIES } from '@/application/industry/model';
import { ProductRenewType } from '@infrastructure/dtos/product_renew';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminProductFaq } from '@presentation/features/admin/product/faq';

export default function AdminProductFaqPage({
  session,
  data,
}: {
  session: Session | null;
  data: ProductRenewType;
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminProductFaq industry initialData={data} />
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

  const { id } = context.params as { id: string };
  const snapshot = await firebaseAdminDB
    .collection(INDUSTRIES)
    .where('id', '==', id)
    .get();
  const doc = snapshot.docs[0];

  if (!doc) {
    return { notFound: true };
  }

  return {
    props: {
      session,
      data: doc.data() as ProductRenewType,
    },
  };
};
