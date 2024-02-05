import { useSetRecoilState } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { headerNavItems } from '@presentation/components/header/data';
import {
  Background,
  Container,
  Content,
  MainItemLink,
  MainItemTitle,
  Sub,
  SubItem,
  SubItemLink,
  SubItemTitle,
  SubItems,
} from './styles';

export function MobileNavs(): React.ReactNode {
  const setIsHamburgerOpen = useSetRecoilState(HamburgerState);

  const handleCloseHamburger = () => {
    setIsHamburgerOpen(false);
  };

  return (
    <>
      <Container>
        {headerNavItems.map((item, index) => (
          <Content key={index}>
            <MainItemLink
              href={item.link}
              target={item.link.startsWith('http') ? '_blank' : '_self'}
              onClick={handleCloseHamburger}
            >
              <MainItemTitle>{item.title}</MainItemTitle>
            </MainItemLink>
            {item.items && (
              <Sub>
                <SubItems>
                  {item.items.map((listItem, listItemIndex) => (
                    <SubItem key={listItemIndex}>
                      <SubItemLink
                        href={listItem.link}
                        onClick={handleCloseHamburger}
                      >
                        <SubItemTitle>{listItem.title}</SubItemTitle>
                      </SubItemLink>
                    </SubItem>
                  ))}
                </SubItems>
              </Sub>
            )}
          </Content>
        ))}
      </Container>

      <Background onClick={handleCloseHamburger} />
    </>
  );
}
