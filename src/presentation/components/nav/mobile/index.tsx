import { useRouter } from 'next/router';
import Link from 'next/link';
import { useSetRecoilState } from 'recoil';
import { hamburgerState } from '@application/recoil/hamburger';
import { userPages } from '@infrastructure/data/pages/user';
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
  const setIsHamburgerOpen = useSetRecoilState(hamburgerState);

  const handleCloseHamburger = () => {
    setIsHamburgerOpen(false);
  };

  const isLinkActive = (currentPath: string, targetPath: string): boolean => {
    return currentPath.startsWith(targetPath);
  };

  return (
    <>
      <ul className={container}>
        {userPages.map((item, index) => (
          <li key={index} className={content}>
            <Link
              href={item.link}
              target={item.link.startsWith('http') ? '_blank' : '_self'}
              onClick={handleCloseHamburger}
              className={mainItemLink}
            >
              <h1 className={mainItemTitle}>{getIconWithTitle(item.title)}</h1>
            </Link>
            {item.items && (
              <div className={sub}>
                <ul className={subItems}>
                  {item.items.map((listItem, listItemIndex) => (
                    <li key={listItemIndex} className={subItem}>
                      <Link
                        href={listItem.link}
                        onClick={handleCloseHamburger}
                        className={`${subItemLink} ${
                          isLinkActive(router.asPath, listItem.link)
                            ? subActiveLink
                            : ''
                        }`}
                      >
                        <h1
                          className={subItemTitle}
                        >{`· ${listItem.title}`}</h1>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ul>

      <span className={background} onClick={handleCloseHamburger} />
    </>
  );
}
