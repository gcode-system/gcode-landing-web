import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminProgram } from '@presentation/features/admin/program';
import { ProgramRenewTypes } from '@/infrastructure/dtos/program_renew';

export default function AdminProgramPage({
  session,
  data,
}: {
  session: Session | null;
  data: ProgramRenewTypes[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminProgram initialData={data} />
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
    .collection(CollectionEnum.PROGRAMS_RENEW)
    .orderBy('order', 'asc')
    .get();
  const data = dataRef.docs.map((doc) => doc.data() as ProgramRenewTypes);

  return {
    props: { session, data },
  };
};
