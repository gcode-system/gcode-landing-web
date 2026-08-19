import {
  createDefaultGreetingData,
  normalizeGreetingData,
} from '@application/firebase/services/greeting';
import {
  GreetingType,
  LegacyGreetingType,
} from '@infrastructure/dtos/greeting';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { AdminGreeting } from '@presentation/features/admin/greeting';
import { AuthLayout } from '@presentation/layout/auth';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';

export default function AdminGreetingPage({
  session,
  data,
}: {
  session: Session | null;
  data: GreetingType;
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminGreeting initialData={data} />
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
    .collection(CollectionEnum.GREETINGS)
    .doc('main')
    .get();

  const data = dataRef.exists
    ? normalizeGreetingData(dataRef.data() as LegacyGreetingType)
    : createDefaultGreetingData();

  return {
    props: { session, data },
  };
};
