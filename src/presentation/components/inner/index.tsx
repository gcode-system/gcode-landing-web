import { container } from './styles';

export type InnerProps = {
  children: React.ReactNode | React.ReactNode[];
};
export function Inner(props: InnerProps): React.ReactNode {
  const { children } = props;

  return <div className={container}>{children}</div>;
}
