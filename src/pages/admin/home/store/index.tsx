import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { HomeStoreType } from '@infrastructure/dtos/home';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminHomeStore } from '@presentation/features/admin/home/store';

export default function AdminHomeStorePage({
  session,
  data,
}: {
  session: Session | null;
  data: HomeStoreType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminHomeStore initialData={data} />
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
    .collection(CollectionEnum.HOME_STORES)
    .orderBy('order', 'asc')
    .get();
  const data = dataRef.docs.map((doc) => doc.data() as HomeStoreType);

  return {
    props: { session, data },
  };
};
