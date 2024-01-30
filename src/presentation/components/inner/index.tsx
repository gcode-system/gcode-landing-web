import { InnerProps } from './types';
import { Container } from './styles';

export function Inner(props: InnerProps): React.ReactNode {
  const { children } = props;

  return <Container>{children}</Container>;
}
