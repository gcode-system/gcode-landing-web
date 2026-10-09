import { useCallback, useEffect, useRef, useState } from 'react';
import { css } from '@emotion/react';
import Link from 'next/link';
import { userPages } from '@infrastructure/data/pages/user';
import { loadUserNavigationPages } from '../loadUserPages';
import {
  container,
  content,
  mainItemLink,
  sub,
  subItems,
  subItem,
  subItemLink,
  subItemTitle,
  hoveredContainer,
} from './styles';

export function DesktopNavs(): React.ReactNode {
  const [isSubHovered, setIsSubHovered] = useState<boolean>(false);
  const [pages, setPages] = useState(() => userPages);
  const ulRefs = useRef<Array<HTMLUListElement | null>>([]);

  const applyMaxSubItemsHeight = useCallback((): number => {
    const ulElements = ulRefs.current.filter(
      (ul): ul is HTMLUListElement => ul !== null,
    );

    if (ulElements.length === 0) {
      return 0;
    }

    ulElements.forEach((ul) => {
      ul.style.height = 'auto';
    });

    const maxHeight = Math.max(...ulElements.map((ul) => ul.clientHeight), 0);

    ulElements.forEach((ul) => {
      ul.style.height = `${maxHeight}px`;
    });

    return maxHeight;
  }, []);

  const handleMouseEnter = () => {
    const headerElement = document.querySelector('header');
    const maxHeight = applyMaxSubItemsHeight();

    headerElement?.classList.add('active');

    if (headerElement) {
      headerElement.style.paddingBottom = `${maxHeight}px`;
    }

    setIsSubHovered(true);
  };

  const handleMouseLeave = () => {
    const headerElement = document.querySelector('header');

    headerElement?.classList.remove('active');

    if (headerElement) {
      headerElement.style.paddingBottom = '0px';
    }

    setIsSubHovered(false);
  };

  useEffect(() => {
    let isMounted = true;

    const fetchNavData = async () => {
      try {
        const nextPages = await loadUserNavigationPages();
        if (isMounted) setPages(nextPages);
      } catch (_error) {
        if (!isMounted) return;

        setPages(userPages);
      }
    };

    fetchNavData();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    ulRefs.current = ulRefs.current.slice(0, pages.length);

    const maxHeight = applyMaxSubItemsHeight();

    if (isSubHovered) {
      const headerElement = document.querySelector('header');

      if (headerElement) {
        headerElement.style.paddingBottom = `${maxHeight}px`;
      }
    }
  }, [applyMaxSubItemsHeight, isSubHovered, pages]);

  useEffect(() => {
    return () => {
      const headerElement = document.querySelector('header');

      headerElement?.classList.remove('active');

      if (headerElement) {
        headerElement.style.paddingBottom = '0px';
      }
    };
  }, []);

  return (
    <div
      css={css`
        ${container};
        ${isSubHovered ? hoveredContainer : ''};
      `}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {pages.map((item, index) => (
        <div key={item.title} css={content}>
          <Link
            href={item.link}
            target={item.link.startsWith('http') ? '_blank' : '_self'}
            rel={
              item.link.startsWith('http') ? 'noopener noreferrer' : undefined
            }
            css={mainItemLink}
          >
            <h1>{item.title}</h1>
          </Link>

          {item.items && (
            <div css={sub}>
              <ul
                ref={(el) => {
                  ulRefs.current[index] = el;
                }}
                css={subItems}
              >
                {item.items.map((listItem) => (
                  <li key={`${item.title}-${listItem.title}`} css={subItem}>
                    <Link
                      href={listItem.link}
                      target={
                        listItem.link.startsWith('http') ? '_blank' : '_self'
                      }
                      rel={
                        listItem.link.startsWith('http')
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      css={subItemLink}
                    >
                      <h1 css={subItemTitle}>{listItem.title}</h1>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
