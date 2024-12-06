import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { PosCoverType } from '@infrastructure/dtos/cover';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminPosCover } from '@presentation/features/admin/pos/cover';

export default function AdminPosCoverPage({
  session,
  data,
}: {
  session: Session | null;
  data: PosCoverType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminPosCover initialData={data} />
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
    .collection(CollectionEnum.POS_COVERS)
    .orderBy('order', 'asc')
    .get();
  const data = dataRef.docs.map((doc) => doc.data() as PosCoverType);

  return {
    props: { session, data },
  };
};
