import Link from 'next/link';
import { userPages } from '@infrastructure/data/pages/user';
import {
  container,
  content,
  mainItemChevron,
  mainItemLink,
  mainItemTitle,
  sub,
  subItems,
  subItem,
  subItemLink,
  subItemTitle,
  subItemDesc,
} from './styles';

export function DesktopNavs(): React.ReactNode {
  return (
    <div className={container}>
      {userPages.map((item, index) => (
        <div key={index} className={content}>
          <Link
            href={item.link}
            target={item.link.startsWith('http') ? '_blank' : '_self'}
            className={mainItemLink}
          >
            <h1 className={mainItemTitle}>{item.title}</h1>

            {item.items && item.items.length > 0 && (
              <svg viewBox="0 0 36 36" fill="none" className={mainItemChevron}>
                <path d="M19.1932 24.2557C18.5342 24.9148 17.4658 24.9148 16.8068 24.2557L6.68176 14.1307C6.02275 13.4717 6.02275 12.4033 6.68176 11.7443C7.34077 11.0852 8.40924 11.0852 9.06824 11.7443L18 20.676L26.9318 11.7443C27.5908 11.0852 28.6592 11.0852 29.3182 11.7443C29.9773 12.4033 29.9773 13.4717 29.3182 14.1307L19.1932 24.2557Z" />
              </svg>
            )}
          </Link>
          {item.items && (
            <div className={sub}>
              <ul className={subItems}>
                {item.items.map((listItem, listItemIndex) => (
                  <li key={listItemIndex} className={subItem}>
                    <Link href={listItem.link} className={subItemLink}>
                      <h1 className={subItemTitle}>{listItem.title}</h1>
                      <p className={subItemDesc}>{listItem.description}</p>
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
