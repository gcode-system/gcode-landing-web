import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { HomeAdvantageType } from '@infrastructure/dtos/home';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminAdvantage } from '@presentation/features/admin/home/advantage';

export default function AdminAdvantagePage({
  session,
  data,
}: {
  session: Session | null;
  data: HomeAdvantageType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminAdvantage initialData={data} />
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
    .collection(CollectionEnum.HOME_ADVANTAGE)
    .get();
  const data = dataRef.docs.map((doc) => doc.data() as HomeAdvantageType);

  return {
    props: { session, data },
  };
};
