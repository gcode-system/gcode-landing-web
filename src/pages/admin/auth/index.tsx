// src/pages/admin/auth/index.tsx
import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';
import { AdminAuth } from '@presentation/features/admin/auth';

export default AdminAuth;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);

  if (session) {
    return {
      redirect: {
        destination: '/admin',
        permanent: false,
      },
    };
  }

  return {
    props: {},
  };
};
