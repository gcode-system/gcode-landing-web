import { useSetRecoilState } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { headerNavItems } from '@infrastructure/data/pages';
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
} from './styles';

export function MobileNavs(): React.ReactNode {
  const setIsHamburgerOpen = useSetRecoilState(HamburgerState);

  const handleCloseHamburger = () => {
    setIsHamburgerOpen(false);
  };

  return (
    <>
      <ul className={container}>
        {headerNavItems.map((item, index) => (
          <li key={index} className={content}>
            <a
              href={item.link}
              target={item.link.startsWith('http') ? '_blank' : '_self'}
              onClick={handleCloseHamburger}
              className={mainItemLink}
            >
              <h1 className={mainItemTitle}>{item.title}</h1>
            </a>
            {item.items && (
              <div className={sub}>
                <ul className={subItems}>
                  {item.items.map((listItem, listItemIndex) => (
                    <li key={listItemIndex} className={subItem}>
                      <a
                        href={listItem.link}
                        onClick={handleCloseHamburger}
                        className={subItemLink}
                      >
                        <h1 className={subItemTitle}>{listItem.title}</h1>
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
