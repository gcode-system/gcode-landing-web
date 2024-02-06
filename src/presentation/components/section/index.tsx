import { SectionProps } from './types';
import { Container } from './styles';

export function Section(props: SectionProps): React.ReactNode {
  const {
    children,
    useHorizontalCenterAlignment = false,
    useMaxWidth = false,
    usePaddingHorizontal = true,
  } = props;

  return (
    <Container
      $useHorizontalCenterAlignment={useHorizontalCenterAlignment}
      $useMaxWidth={useMaxWidth}
      $usePaddingHorizontal={usePaddingHorizontal}
    >
      {children}
    </Container>
  );
}
