import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { ProgramRenewTypes } from '@infrastructure/dtos/program_renew';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminProgramInquiry } from '@presentation/features/admin/program/inquiry';

export default function AdminProgramInquiryPage({
  session,
  data,
}: {
  session: Session | null;
  data: ProgramRenewTypes;
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminProgramInquiry initialData={data} />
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
  const programSnapshot = await firebaseAdminDB
    .collection(CollectionEnum.PROGRAMS_RENEW)
    .where('id', '==', id)
    .limit(1)
    .get();
  const data = programSnapshot.docs[0]?.data() as ProgramRenewTypes | undefined;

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
