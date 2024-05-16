import { useSession } from 'next-auth/react';
import { container } from './styles';

export function Admin(): React.ReactNode {
  const { data } = useSession();
  console.log(data);

  return <div css={container}>Admin Page !!!</div>;
}
