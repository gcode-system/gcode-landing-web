import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import useDetectScroll from '@smakss/react-scroll-direction';
import { Divide } from 'hamburger-react';
import { isDesktop } from 'react-device-detect';
import { css } from '@emotion/react';
import { useRecoilState, useRecoilValue } from 'recoil';
import { hamburgerState } from '@application/recoil/hamburger';
import { introMotionState } from '@application/recoil/IntroMotion';
import { Logo } from '@presentation/components/logo';
import { Inner } from '@presentation/components/inner';
import { DesktopNavs } from '@presentation/components/nav/desktop';
import {
  activeMobileTelButton,
  appearContainer,
  container,
  content,
  hamburger,
  hiddenContainer,
  mobileImageFilterUnsetContainer,
  mobileTelButton,
  scrollTopContainer,
} from './styles';

export function Header(): React.ReactNode {
  const router = useRouter();
  const { scrollDir, scrollPosition } = useDetectScroll();
  const [isHamburgerOpen, setIsHamburgerOpen] = useRecoilState(hamburgerState);
  const isEndedIntroMotion = useRecoilValue(introMotionState);
  const [isShowHeader, setIsShowHeader] = useState<boolean>(false);
  const [isMouseOverHeader, setIsMouseOverHeader] = useState<boolean>(false);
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

  const handleMouseEnter = () => {
    if (isDesktop) {
      setIsMouseOverHeader(true);
    }
  };

  const handleMouseLeave = () => {
    if (isDesktop) {
      setIsMouseOverHeader(false);
    }
  };

  useEffect(() => {
    if (isEndedIntroMotion) {
      setTimeout(() => {
        setIsShowHeader(true);
      }, 0);
    }
  }, [isEndedIntroMotion]);

  const headerContent = useMemo(() => {
    if (!isShowHeader) {
      return <></>;
    }

    return (
      <header
        css={css`
          ${container};
          ${!isHamburgerOpen && scrollDir === 'down'
            ? hiddenContainer
            : appearContainer};
          ${scrollPosition.top === 0 && isMainPage && !isMouseOverHeader
            ? scrollTopContainer
            : ''};
          ${isHamburgerOpen ? mobileImageFilterUnsetContainer : ''};
        `}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Inner>
          <div css={content}>
            <Logo alt="" href="/?intro=skip" />

            <a
              href="tel:1688-2283"
              css={css`
                ${mobileTelButton};
                ${isHamburgerOpen ? activeMobileTelButton : ''};
              `}
            >
              {/* // temp: 3d icon 추가 예정  */}
            </a>

            <div css={hamburger}>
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
  }, [
    isEndedIntroMotion,
    isHamburgerOpen,
    isShowHeader,
    isMouseOverHeader,
    scrollDir,
    scrollPosition,
  ]);

  return headerContent;
}
