import { useEffect, useMemo, useState } from 'react';
import useDetectScroll from '@smakss/react-scroll-direction';
import { Divide } from 'hamburger-react';
import { useRecoilState } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { Section } from '@presentation/components/section';
import { Image } from '@presentation/components/image';
import { DesktopNavs } from '@presentation/components/nav/desktop';
import {
  container,
  content,
  hamburger,
  hiddenContainer,
  opacityContainer,
  transparentContainer,
} from './styles';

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
      <header
        className={`${container} ${
          !isHamburgerOpen && scrollDir === 'down' ? hiddenContainer : ''
        }`}
      >
        <Section useMaxWidth useHorizontalCenterAlignment>
          <div className={content}>
            <Image
              height="50%"
              aspectRatio="2.9565217391 / 1"
              alt=""
              href="/"
            />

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
        </Section>
      </header>
    );
  }, [isHamburgerOpen, scrollDir]);

  return headerContent;
}
