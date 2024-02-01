import { useMemo } from 'react';
import useDetectScroll from '@smakss/react-scroll-direction';
import { Inner } from '@presentation/components/inner';
import { Logo } from '@presentation/components/logo';
import { Navs } from '@presentation/components/header/nav';
import { Container, Content } from './styles';

export function Header(): React.ReactNode {
  const { scrollDir } = useDetectScroll();

  const headerContent = useMemo(
    () => (
      <Container $isHidden={scrollDir === 'down'}>
        <Inner>
          <Content>
            <Logo height="60%" aspectRatio="2.9565217391 / 1" alt="" />

            <h1>asd</h1>
          </Content>

          <Navs />
        </Inner>
      </Container>
    ),
    [scrollDir]
  );

  return headerContent;
}
