import { headerNavItems } from '@presentation/components/header/data';
import {
  Container,
  Content,
  MainItemChevron,
  MainItemLink,
  MainItemTitle,
  Sub,
  SubItem,
  SubItemDesc,
  SubItemLink,
  SubItemTitle,
  SubItems,
} from './styles';

export function DesktopNavs(): React.ReactNode {
  return (
    <Container>
      {headerNavItems.map((item, index) => (
        <Content key={index}>
          <MainItemLink
            href={item.link}
            target={item.link.startsWith('http') ? '_blank' : '_self'}
          >
            <MainItemTitle>{item.title}</MainItemTitle>

            {item.items && item.items.length > 0 && (
              <MainItemChevron viewBox="0 0 36 36" fill="none">
                <path d="M19.1932 24.2557C18.5342 24.9148 17.4658 24.9148 16.8068 24.2557L6.68176 14.1307C6.02275 13.4717 6.02275 12.4033 6.68176 11.7443C7.34077 11.0852 8.40924 11.0852 9.06824 11.7443L18 20.676L26.9318 11.7443C27.5908 11.0852 28.6592 11.0852 29.3182 11.7443C29.9773 12.4033 29.9773 13.4717 29.3182 14.1307L19.1932 24.2557Z" />
              </MainItemChevron>
            )}
          </MainItemLink>
          {item.items && (
            <Sub>
              <SubItems>
                {item.items.map((listItem, listItemIndex) => (
                  <SubItem key={listItemIndex}>
                    <SubItemLink href={listItem.link}>
                      <SubItemTitle>{listItem.title}</SubItemTitle>
                      <SubItemDesc>{listItem.description}</SubItemDesc>
                    </SubItemLink>
                  </SubItem>
                ))}
              </SubItems>
            </Sub>
          )}
        </Content>
      ))}
    </Container>
  );
}
