import { useRecoilValue } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { Section } from '@presentation/components/section';
import { container } from './styles';

export function Footer(): React.ReactNode {
  const isHamburgerOpen = useRecoilValue(HamburgerState);

  return (
    <footer className={container(isHamburgerOpen)}>
      <Section>
        <h1>This is Footer Component !!!</h1>
      </Section>
    </footer>
  );
}
