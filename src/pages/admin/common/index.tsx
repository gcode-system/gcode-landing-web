import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { getCommonPagesData } from '@application/firebase/services/commonPage';
import { CommonPageType } from '@infrastructure/dtos/common_page';
import { AuthLayout } from '@presentation/layout/auth';
import { AdminCommonPage } from '@presentation/features/admin/common';

export default function AdminCommonPageRoute({
  session,
  data,
}: {
  session: Session | null;
  data: CommonPageType[];
}) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <AdminCommonPage initialData={data} />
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

  const data = await getCommonPagesData();

  return {
    props: { session, data },
  };
};
