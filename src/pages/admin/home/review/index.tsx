import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { CollectionEnum } from '@infrastructure/enums/collections';
import {
  HOME_REVIEW_SETTINGS_DOC_ID,
  HomeReviewType,
} from '@infrastructure/dtos/home';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminHomeReview } from '@presentation/features/admin/home/review';

export default function AdminHomeReviewPage({
  session,
  data,
  isSectionVisible,
}: {
  session: Session | null;
  data: HomeReviewType[];
  isSectionVisible: boolean;
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminHomeReview
          initialData={data}
          initialIsSectionVisible={isSectionVisible}
        />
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

  const collectionRef = firebaseAdminDB.collection(CollectionEnum.HOME_REVIEWS);
  const [dataRef, settingsRef] = await Promise.all([
    collectionRef.orderBy('order', 'asc').get(),
    collectionRef.doc(HOME_REVIEW_SETTINGS_DOC_ID).get(),
  ]);

  const data = dataRef.docs.map((doc) => doc.data() as HomeReviewType);
  const isSectionVisible = settingsRef.exists
    ? settingsRef.data()?.isSectionVisible !== false
    : true;

  return {
    props: { session, data, isSectionVisible },
  };
};
