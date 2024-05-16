import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { StoreType } from '@infrastructure/dtos/store';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminStore } from '@presentation/features/admin/store';

export default function AdminStorePage({
  session,
  data,
}: {
  session: Session | null;
  data: StoreType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminStore initialData={data} />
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
    .collection(CollectionEnum.STORES)
    .orderBy('order', 'asc')
    .get();
  const data = dataRef.docs.map((doc) => doc.data() as StoreType);

  return {
    props: { session, data },
  };
};
