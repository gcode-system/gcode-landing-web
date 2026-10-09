import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { ProgramTypeRenewType } from '@infrastructure/dtos/program_type_renew';
import { ProgramRenewTypes } from '@infrastructure/dtos/program_renew';
import { programTypeOptions } from '@presentation/features/program/model';
import { getProgramTypesData } from '@application/firebase/services/programType';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminProgramType } from '@presentation/features/admin/programType';

export default function AdminProgramTypePage({
  session,
  data,
  legacyTypes,
}: {
  session: Session | null;
  data: ProgramTypeRenewType[];
  legacyTypes: ProgramTypeRenewType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminProgramType initialData={data} legacyTypes={legacyTypes} />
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

  const [data, legacyDocs] = await Promise.all([
    getProgramTypesData(),
    firebaseAdminDB.collection(CollectionEnum.PROGRAMS_RENEW).orderBy('order', 'asc').get(),
  ]);
  const legacyTypes = programTypeOptions(
    legacyDocs.docs.map((doc) => doc.data() as ProgramRenewTypes), data,
  ).filter((item) => !data.some((saved) => saved.type === item.type));
  return { props: { session, data, legacyTypes } };
};
