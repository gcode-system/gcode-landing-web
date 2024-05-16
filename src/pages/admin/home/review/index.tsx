import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { HomeReviewType } from '@infrastructure/dtos/home';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminHomeReview } from '@presentation/features/admin/home/review';

export default function AdminHomeReviewPage({
  session,
  data,
}: {
  session: Session | null;
  data: HomeReviewType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminHomeReview initialData={data} />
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
    .collection(CollectionEnum.HOME_REVIEWS)
    .orderBy('order', 'asc')
    .get();
  const data = dataRef.docs.map((doc) => doc.data() as HomeReviewType);

  return {
    props: { session, data },
  };
};
