import { useRecoilValue } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { Header } from '@presentation/components/header';
import { MobileNavs } from '@presentation/components/nav/mobile';
import { Footer } from '@presentation/components/footer';
import { BaseLayoutProps } from './types';
import { Container, Main } from './styles';

export function BaseLayout(props: BaseLayoutProps) {
  const { useHeader = true, useFooter = true, children } = props;
  const isHamburgerOpen = useRecoilValue(HamburgerState);

  return (
    <Container>
      {useHeader && <Header />}

      {isHamburgerOpen && <MobileNavs />}

      <Main $isTranslateXByMobileNavsWidth={isHamburgerOpen}>{children}</Main>

      {useFooter && <Footer />}
    </Container>
  );
}
