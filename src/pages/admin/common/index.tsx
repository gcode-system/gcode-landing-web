import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';

export default function AdminCommonPageRoute(): null {
  return null;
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

  return {
    redirect: {
      destination: '/admin/product',
      permanent: false,
    },
  };
};
