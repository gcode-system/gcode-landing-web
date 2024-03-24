import { useRecoilValue } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { Header } from '@presentation/components/header';
import { MobileNavs } from '@presentation/components/nav/mobile';
import { Footer } from '@presentation/components/footer';
import { BaseLayoutProps } from './types';
import {
  container,
  containerWithPaddingTop,
  main,
  mainTranslate,
} from './styles';

export function BaseLayout(props: BaseLayoutProps) {
  const {
    usePaddingTop = true,
    useHeader = true,
    useFooter = true,
    children,
  } = props;
  const isHamburgerOpen = useRecoilValue(HamburgerState);

  return (
    <div
      className={`${container} ${usePaddingTop ? containerWithPaddingTop : ''}`}
    >
      {useHeader && <Header />}

      {isHamburgerOpen && <MobileNavs />}

      <main className={`${main} ${isHamburgerOpen ? mainTranslate : ''}`}>
        {children}
      </main>

      {useFooter && <Footer />}
    </div>
  );
}
