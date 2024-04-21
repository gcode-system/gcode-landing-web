import { useRecoilValue } from 'recoil';
import { ReactLenis } from '@studio-freight/react-lenis';
import { hamburgerState } from '@application/recoil/hamburger';
import { Header } from '@presentation/components/header';
import { MobileNavs } from '@presentation/components/nav/mobile';
import { FloatingMenu } from '@presentation/components/floatingMenu';
import { Footer } from '@presentation/components/footer';
import { BaseLayoutProps } from './types';
import {
  container,
  containerWithPaddingTop,
  main,
  mainTranslate,
} from './styles';

const lenisOptions = {
  lerp: 0.1,
  // duration: 2,
  smoothWheel: true,
};

export function BaseLayout(props: BaseLayoutProps) {
  const {
    usePaddingTop = true,
    useHeader = true,
    useFooter = true,
    useFloatingMenu = false,
    children,
  } = props;
  const isHamburgerOpen = useRecoilValue(hamburgerState);

  return (
    <ReactLenis root options={lenisOptions}>
      <div
        className={`${container} ${
          usePaddingTop ? containerWithPaddingTop : ''
        }`}
      >
        {useHeader && <Header />}

        {isHamburgerOpen && <MobileNavs />}

        <div className={`${main} ${isHamburgerOpen ? mainTranslate : ''}`}>
          {children}
        </div>

        {useFloatingMenu && <FloatingMenu />}

        {useFooter && <Footer />}
      </div>
    </ReactLenis>
  );
}
