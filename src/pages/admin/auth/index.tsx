import { GetServerSideProps } from 'next';
import { withUser, withUserTokenSSR } from 'next-firebase-auth';
import { AdminAuth } from '@presentation/features/admin/auth';

function AdminAuthPage() {
  return <AdminAuth />;
}

export const getServerSideProps: GetServerSideProps = withUserTokenSSR()();

export default withUser()(AdminAuthPage);
