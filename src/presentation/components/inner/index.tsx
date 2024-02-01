import { InnerProps } from './types';
import { Container, Content } from './styles';

export function Inner(props: InnerProps): React.ReactNode {
  const { children } = props;

  return (
    <Container>
      <Content>{children}</Content>
    </Container>
  );
}
