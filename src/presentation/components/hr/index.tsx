import { container, line } from './styles';

export function Hr(): React.ReactNode {
  return (
    <div css={container}>
      <div css={line} />
    </div>
  );
}
