import { useSession } from 'next-auth/react';

export function Admin(): React.ReactNode {
  const { data } = useSession();

  return <div>Admin Page !!!</div>;
}
