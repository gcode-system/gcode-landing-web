import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { HomeMeritType } from '@infrastructure/dtos/home';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminHomeMerit } from '@presentation/features/admin/home/merit';

export default function AdminHomeMeritPage({
  session,
  data,
}: {
  session: Session | null;
  data: HomeMeritType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminHomeMerit initialData={data} />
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
    .collection(CollectionEnum.HOME_MERITS)
    .orderBy('order', 'asc')
    .get();
  const data = dataRef.docs.map((doc) => doc.data() as HomeMeritType);

  return {
    props: { session, data },
  };
};
