import { GetServerSideProps } from 'next';
import { withUser, withUserTokenSSR } from 'next-firebase-auth';
import { AuthLayout } from '@presentation/layout/auth';
import { Admin } from '@presentation/features/admin';

function AdminPage() {
  return (
    <AuthLayout>
      <Admin />
    </AuthLayout>
  );
}

export const getServerSideProps: GetServerSideProps = withUserTokenSSR()();

export default withUser()(AdminPage);
