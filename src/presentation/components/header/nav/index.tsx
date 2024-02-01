import { headerNavItems } from '@presentation/components/header/data';
import {
  Chevron,
  Container,
  Desc,
  Item,
  ItemContainer,
  Items,
  Nav,
  Subject,
  Title,
} from './styles';

export function Navs(): React.ReactNode {
  return (
    <Container>
      {headerNavItems.map((item, index) => (
        <Nav key={index}>
          <Subject
            href={item.link}
            target={item.link.startsWith('http') ? '_blank' : '_self'}
          >
            {item.title}

            {item.items && item.items.length > 0 && (
              <Chevron viewBox="0 0 36 36" fill="none">
                <path d="M19.1932 24.2557C18.5342 24.9148 17.4658 24.9148 16.8068 24.2557L6.68176 14.1307C6.02275 13.4717 6.02275 12.4033 6.68176 11.7443C7.34077 11.0852 8.40924 11.0852 9.06824 11.7443L18 20.676L26.9318 11.7443C27.5908 11.0852 28.6592 11.0852 29.3182 11.7443C29.9773 12.4033 29.9773 13.4717 29.3182 14.1307L19.1932 24.2557Z" />
              </Chevron>
            )}
          </Subject>
          {item.items && (
            <ItemContainer>
              <Items>
                {item.items.map((listItem, listItemIndex) => (
                  <Item key={listItemIndex} href={listItem.link}>
                    <Title>{listItem.title}</Title>
                    <Desc>{listItem.description}</Desc>
                  </Item>
                ))}
              </Items>
            </ItemContainer>
          )}
        </Nav>
      ))}
    </Container>
  );
}
