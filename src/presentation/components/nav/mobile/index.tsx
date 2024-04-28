import { useRouter } from 'next/router';
import { useSetRecoilState } from 'recoil';
import { hamburgerState } from '@application/recoil/hamburger';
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
  background,
  subActiveLink,
} from './styles';

const getTitleIcon = (title: string): string => {
  switch (title) {
    case '제품소개':
      return '⚙️';
    case '설치사례':
      return '💬';
    case '회사소개':
      return '🏢';
    case '고객센터':
      return '🙌';
    default:
      return '';
  }
};

export function MobileNavs(): React.ReactNode {
  const router = useRouter();
  const setIsHamburgerOpen = useSetRecoilState(hamburgerState);

  console.log(router.pathname);

  const handleCloseHamburger = () => {
    setIsHamburgerOpen(false);
  };

  return (
    <>
      <ul className={container}>
        {userPages.map((item, index) => (
          <li key={index} className={content}>
            <a
              href={item.link}
              target={item.link.startsWith('http') ? '_blank' : '_self'}
              onClick={handleCloseHamburger}
              className={mainItemLink}
            >
              <h1 className={mainItemTitle}>
                {getTitleIcon(item.title) + ' ' + item.title}
              </h1>
            </a>
            {item.items && (
              <div className={sub}>
                <ul className={subItems}>
                  {item.items.map((listItem, listItemIndex) => (
                    <li key={listItemIndex} className={subItem}>
                      <a
                        href={listItem.link}
                        onClick={handleCloseHamburger}
                        className={`${subItemLink} ${
                          router.asPath === listItem.link ? subActiveLink : ''
                        }`}
                      >
                        <h1
                          className={subItemTitle}
                        >{`· ${listItem.title}`}</h1>
                      </a>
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
