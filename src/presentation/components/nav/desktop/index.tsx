import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { userPages } from '@infrastructure/data/pages/user';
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
  hoveredContainer,
} from './styles';

export function DesktopNavs(): React.ReactNode {
  const [isSubHovered, setIsSubHovered] = useState<boolean>(false);
  const [maxHeight, setMaxHeight] = useState<number>(0);
  const ulRefs = useRef<Array<HTMLUListElement | null>>([]);

  const handleMouseEnter = () => {
    const headerElement = document.querySelector('header');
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
    const heights = ulRefs.current
      .filter((ul) => ul !== null)
      .map((ul) => ul!.clientHeight);

    const newMaxHeight = Math.max(...heights, 0);
    setMaxHeight(newMaxHeight);

    ulRefs.current.forEach((ul) => {
      if (ul !== null) {
        ul.style.height = `${newMaxHeight}px`;
      }
    });
  }, []);

  return (
    <div
      className={`${container} ${isSubHovered ? hoveredContainer : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {userPages.map((item, index) => (
        <div key={index} className={content}>
          <Link
            href={item.link}
            target={item.link.startsWith('http') ? '_blank' : '_self'}
            className={mainItemLink}
          >
            <h1 className={mainItemTitle}>{item.title}</h1>
          </Link>
          {item.items && (
            <div className={sub}>
              <ul
                ref={(el) => {
                  ulRefs.current[index] = el;
                }}
                className={subItems}
              >
                {item.items.map((listItem, listItemIndex) => (
                  <li key={listItemIndex} className={subItem}>
                    <Link
                      href={listItem.link}
                      target={
                        listItem.link.startsWith('http') ? '_blank' : '_self'
                      }
                      className={subItemLink}
                    >
                      <h1 className={subItemTitle}>{listItem.title}</h1>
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
