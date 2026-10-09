import { hamburgerState } from '@application/recoil/hamburger';
import { introMotionState } from '@application/recoil/IntroMotion';
import { css } from '@emotion/react';
import { FloatingMenu } from '@presentation/components/floatingMenu';
import { Footer } from '@presentation/components/footer';
import { Header } from '@presentation/components/header';
import { MobileNavs } from '@presentation/components/nav/mobile';
import { ReactLenis } from '@studio-freight/react-lenis';
import { useEffect, useRef } from 'react';
import { useRecoilValue } from 'recoil';
import {
  container,
  main,
  mainTranslate,
  widthPaddingHorizontal,
  widthPaddingVertical,
} from './styles';
import { BaseLayoutProps } from './types';
import { LenisResizeSync } from './LenisResizeSync';

const lenisOptions = {
  lerp: 0.1,
  smoothWheel: true,
};

export function BaseLayout(props: BaseLayoutProps) {
  const {
    useHeader = true,
    useFooter = true,
    useFloatingMenu = true,
    usePaddingVertical = false,
    usePaddingHorizontal = true,
    useLenis = false,
    children,
  } = props;

  const contentRef = useRef<HTMLDivElement>(null);
  const isHamburgerOpen = useRecoilValue(hamburgerState);
  const isEndedIntroMotion = useRecoilValue(introMotionState);

  useEffect(() => {
    if (!isEndedIntroMotion) {
      document.body.style.overflow = 'hidden';
      return;
    }

    document.body.style.overflow = '';
  }, [isEndedIntroMotion]);

  // custom scrollbar style
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const isCustomScrollbar = searchParams.get('scrollbar') === 'custom';

    if (isCustomScrollbar) {
      const scrollbarStyle = `
        ::-webkit-scrollbar {
          width: 2rem;
        }
        ::-webkit-scrollbar-track {
          background: rgba(45, 90, 240, .1);
        }
        ::-webkit-scrollbar-thumb {
          border-radius: 2rem;
          background: #2d5af0;
        }
      `;

      const styleSheet = document.createElement('style');
      styleSheet.innerText = scrollbarStyle;
      document.head.appendChild(styleSheet);

      return () => {
        document.head.removeChild(styleSheet);
      };
    }
  }, []);

  const content = (
    <div ref={useLenis ? contentRef : undefined} css={container}>
      {useLenis && <LenisResizeSync contentRef={contentRef} />}
      {useHeader && <Header />}

      {isHamburgerOpen && <MobileNavs />}

      <div
        css={css`
          ${main};
          ${isHamburgerOpen ? mainTranslate : ''};
          ${usePaddingVertical ? widthPaddingVertical : ''};
          ${usePaddingHorizontal ? widthPaddingHorizontal : ''};
        `}
      >
        {children}
      </div>

      {useFloatingMenu && <FloatingMenu />}

      {useFooter && <Footer />}
    </div>
  );

  return useLenis ? (
    <ReactLenis root options={lenisOptions}>
      {content}
    </ReactLenis>
  ) : (
    content
  );
}
