import { GetServerSideProps } from 'next';
import { Session } from 'next-auth';
import { getSession, SessionProvider } from 'next-auth/react';
import { AuthLayout } from '@presentation/layout/auth';
import { Admin } from '@presentation/features/admin';

export default function AdminPage({ session }: { session: Session | null }) {
  return (
    <SessionProvider session={session}>
      <AuthLayout>
        <Admin />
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

  if (context.resolvedUrl === '/admin') {
    return {
      redirect: {
        destination: '/admin/home/solution',
        permanent: false,
      },
    };
  }

  return {
    props: { session },
  };
};
