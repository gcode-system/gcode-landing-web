import { SectionProps } from './types';
import { container } from './styles';

export function Section(props: SectionProps): React.ReactNode {
  const {
    children,
    useHorizontalCenterAlignment = false,
    useMaxWidth = false,
    usePaddingHorizontal = false,
  } = props;

  return (
    <section
      className={container(
        useMaxWidth,
        useHorizontalCenterAlignment,
        usePaddingHorizontal
      )}
    >
      {children}
    </section>
  );
}
