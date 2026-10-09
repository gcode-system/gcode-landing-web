import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminProgram } from '@presentation/features/admin/program';
import { ProgramRenewTypes } from '@/infrastructure/dtos/program_renew';
import { ProgramTypeRenewType } from '@/infrastructure/dtos/program_type_renew';
import { getProgramTypesData } from '@application/firebase/services/programType';

export default function AdminProgramPage({
  session,
  data,
  programTypesData,
}: {
  session: Session | null;
  data: ProgramRenewTypes[];
  programTypesData: ProgramTypeRenewType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminProgram initialData={data} programTypesData={programTypesData} />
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

  const [dataRef, programTypesData] = await Promise.all([
    firebaseAdminDB.collection(CollectionEnum.PROGRAMS_RENEW).orderBy('order', 'asc').get(),
    getProgramTypesData(),
  ]);
  const data = dataRef.docs.map((doc) => doc.data() as ProgramRenewTypes);

  return {
    props: { session, data, programTypesData },
  };
};
