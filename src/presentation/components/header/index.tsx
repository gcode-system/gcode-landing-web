import { useEffect, useMemo } from 'react';
import useDetectScroll from '@smakss/react-scroll-direction';
import { Divide } from 'hamburger-react';
import { useRecoilState } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { Inner } from '@presentation/components/inner';
import { Logo } from '@presentation/components/logo';
import { DesktopNavs } from '@presentation/components/nav/desktop';
import { Container, Content, Hamburger } from './styles';

export function Header(): React.ReactNode {
  const { scrollDir } = useDetectScroll();
  const [isHamburgerOpen, setIsHamburgerOpen] = useRecoilState(HamburgerState);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (isHamburgerOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }

    return () => {
      if (typeof window !== 'undefined') {
        document.body.style.overflow = '';
      }
    };
  }, [isHamburgerOpen]);

  const headerContent = useMemo(
    () => (
      <Container $isHidden={!isHamburgerOpen && scrollDir === 'down'}>
        <Inner>
          <Content>
            <Logo height="60%" aspectRatio="2.9565217391 / 1" alt="" />

            <Hamburger>
              <Divide
                toggled={isHamburgerOpen}
                toggle={setIsHamburgerOpen}
                size={22}
                rounded
              />
            </Hamburger>
          </Content>

          <DesktopNavs />
        </Inner>
      </Container>
    ),
    [isHamburgerOpen, scrollDir]
  );

  return headerContent;
}
