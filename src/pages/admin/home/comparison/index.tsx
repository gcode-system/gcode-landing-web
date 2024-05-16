import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { HomeComparisonType } from '@infrastructure/dtos/home';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminHomeComparison } from '@presentation/features/admin/home/comparison';

export default function AdminHomeComparisonPage({
  session,
  data,
}: {
  session: Session | null;
  data: HomeComparisonType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminHomeComparison initialData={data} />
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
    .collection(CollectionEnum.HOME_COMPARISONS)
    .orderBy('order', 'asc')
    .get();
  const data = dataRef.docs.map((doc) => doc.data() as HomeComparisonType);

  return {
    props: { session, data },
  };
};
