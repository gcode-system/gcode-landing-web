import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { FaqTypes } from '@infrastructure/dtos/faq';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminFaq } from '@presentation/features/admin/faq';

export default function AdminFaqPage({
  session,
  data,
}: {
  session: Session | null;
  data: FaqTypes[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminFaq initialData={data} />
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
    .collection(CollectionEnum.FAQS)
    .orderBy('order', 'asc')
    .get();
  const data = dataRef.docs.map((doc) => doc.data() as FaqTypes);

  return {
    props: { session, data },
  };
};
