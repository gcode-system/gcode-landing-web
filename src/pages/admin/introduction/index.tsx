import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { IntroductionType } from '@infrastructure/dtos/introduction';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminIntroduction } from '@presentation/features/admin/introduction';

export default function AdminIntroductionPage({
  session,
  data,
}: {
  session: Session | null;
  data: IntroductionType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminIntroduction initialData={data} />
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
    .collection(CollectionEnum.INTRODUCTIOS)
    .orderBy('order', 'asc')
    .get();
  const data = dataRef.docs.map((doc) => doc.data() as IntroductionType);

  return {
    props: { session, data },
  };
};
