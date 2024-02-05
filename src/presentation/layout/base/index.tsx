import { useRecoilValue } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { Header } from '@presentation/components/header';
import { MobileNavs } from '@presentation/components/nav/mobile';
import { Footer } from '@presentation/components/footer';
import { BaseLayoutProps } from './types';
import { Container, Content, Main } from './styles';

export function BaseLayout(props: BaseLayoutProps) {
  const { useHeader = true, useFooter = true, children } = props;
  const isHamburgerOpen = useRecoilValue(HamburgerState);

  return (
    <Container>
      {useHeader && <Header />}

      <Content $isDisabledScroll={isHamburgerOpen}>
        {isHamburgerOpen && <MobileNavs />}

        <Main $isHamburgerOpen={isHamburgerOpen}>
          {children}

          {useFooter && <Footer />}
        </Main>
      </Content>
    </Container>
  );
}
