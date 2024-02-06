import { useRecoilValue } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { Section } from '@presentation/components/section';
import { Container } from './styles';

export function Footer(): React.ReactNode {
  const isHamburgerOpen = useRecoilValue(HamburgerState);

  return (
    <Container $isTranslateXByMobileNavsWidth={isHamburgerOpen}>
      <Section>
        <h1>This is Footer Component !!!</h1>
      </Section>
    </Container>
  );
}
