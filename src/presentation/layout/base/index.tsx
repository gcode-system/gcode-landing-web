import { Header } from '@presentation/components/header';
import { Footer } from '@presentation/components/footer';
import { BaseLayoutProps } from './types';
import { Container, Content } from './styles';

export function BaseLayout(props: BaseLayoutProps) {
  const { useHeader = true, useFooter = true, children } = props;

  return (
    <Container>
      {useHeader && <Header />}

      <Content>{children}</Content>

      {useFooter && <Footer />}

      <p>{`with Base Layout :)`}</p>
    </Container>
  );
}
