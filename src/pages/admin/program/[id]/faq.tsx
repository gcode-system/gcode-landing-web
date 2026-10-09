import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { ProgramRenewTypes } from '@infrastructure/dtos/program_renew';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminProgramFaq } from '@presentation/features/admin/program/faq';

export default function AdminProgramFaqPage({
  session,
  data,
}: {
  session: Session | null;
  data: ProgramRenewTypes;
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminProgramFaq initialData={data} />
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
  const snapshot = await firebaseAdminDB
    .collection(CollectionEnum.PROGRAMS_RENEW)
    .where('id', '==', id)
    .get();
  const doc = snapshot.docs[0];

  if (!doc) {
    return { notFound: true };
  }

  return {
    props: {
      session,
      data: doc.data() as ProgramRenewTypes,
    },
  };
};
