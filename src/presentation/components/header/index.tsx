import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
import useDetectScroll from '@smakss/react-scroll-direction';
import { Divide } from 'hamburger-react';
import { useRecoilState } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { Logo } from '@presentation/components/logo';
import { Inner } from '@presentation/components/inner';
import { DesktopNavs } from '@presentation/components/nav/desktop';
import {
  appearContainer,
  container,
  content,
  hamburger,
  hiddenContainer,
  homeInitContainer,
  mobileImageFilterUnsetContainer,
} from './styles';

export function Header(): React.ReactNode {
  const router = useRouter();
  const { scrollDir, scrollPosition } = useDetectScroll();
  const [isHamburgerOpen, setIsHamburgerOpen] = useRecoilState(HamburgerState);
  const isMainPage = router.pathname === '/';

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
      <header
        className={`${container} ${
          !isHamburgerOpen && scrollDir === 'down'
            ? hiddenContainer
            : appearContainer
        } ${scrollPosition.top === 0 && isMainPage ? homeInitContainer : ''} ${
          isHamburgerOpen ? mobileImageFilterUnsetContainer : ''
        }`}
      >
        <Inner>
          <div className={content}>
            <Logo alt="" href="/?intro=skip" />

            <div className={hamburger}>
              <Divide
                toggled={isHamburgerOpen}
                toggle={setIsHamburgerOpen}
                size={22}
                rounded
              />
            </div>
          </div>

          <DesktopNavs />
        </Inner>
      </header>
    );
  }, [isHamburgerOpen, scrollDir, scrollPosition]);

  return headerContent;
}
