import { useEffect, useMemo } from 'react';
import useDetectScroll from '@smakss/react-scroll-direction';
import { Divide } from 'hamburger-react';
import { useRecoilState } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { Section } from '@presentation/components/section';
import { Image } from '@presentation/components/image';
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

  const headerContent = useMemo(() => {
    return (
      <Container $isHidden={!isHamburgerOpen && scrollDir === 'down'}>
        <Section useMaxWidth useHorizontalCenterAlignment>
          <Content>
            <Image
              height="50%"
              aspectRatio="2.9565217391 / 1"
              alt=""
              href="/"
            />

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
        </Section>
      </Container>
    );
  }, [isHamburgerOpen, scrollDir]);

  return headerContent;
}
