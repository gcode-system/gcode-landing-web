import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { css } from '@emotion/react';
import { useSetRecoilState } from 'recoil';
import { hamburgerState } from '@application/recoil/hamburger';
import { userPages } from '@infrastructure/data/pages/user';
import { loadUserNavigationPages } from '../loadUserPages';
import { getIconWithTitle } from '@presentation/utils/getIconWithTitle';
import {
  container,
  content,
  mainItemLink,
  mainItemTitle,
  sub,
  subItems,
  subItem,
  subItemLink,
  subItemTitle,
  background,
  subActiveLink,
} from './styles';

export function MobileNavs(): React.ReactNode {
  const router = useRouter();
  const [pages, setPages] = useState(userPages);
  useEffect(() => {
    let mounted = true;
    const fetchPages = async () => {
      try {
        const nextPages = await loadUserNavigationPages();
        if (mounted) setPages(nextPages);
      } catch { /* Keep the static navigation when Firebase is unavailable. */ }
    };
    void fetchPages();
    return () => { mounted = false; };
  }, []);
  const setIsHamburgerOpen = useSetRecoilState(hamburgerState);

  const handleCloseHamburger = () => {
    setIsHamburgerOpen(false);
  };

  const isLinkActive = (currentPath: string, targetPath: string): boolean => {
    return currentPath.startsWith(targetPath);
  };

  return (
    <>
      <ul css={container}>
        {pages.map((item, index) => (
          <li key={index} css={content}>
            <Link
              href={item.link}
              target={item.link.startsWith('http') ? '_blank' : '_self'}
              onClick={handleCloseHamburger}
              css={mainItemLink}
            >
              <h1 css={mainItemTitle}>{getIconWithTitle(item.title)}</h1>
            </Link>
            {item.items && (
              <div css={sub}>
                <ul css={subItems}>
                  {item.items.map((listItem, listItemIndex) => (
                    <li key={listItemIndex} css={subItem}>
                      <Link
                        href={listItem.link}
                        onClick={handleCloseHamburger}
                        css={css`
                          ${subItemLink};
                          ${isLinkActive(router.asPath, listItem.link)
                            ? subActiveLink
                            : ''};
                        `}
                      >
                        <h1 css={subItemTitle}>{`· ${listItem.title}`}</h1>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ul>

      <span css={background} onClick={handleCloseHamburger} />
    </>
  );
}
