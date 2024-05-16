import { container } from './styles';

export function Empty({ message }: { message: string }) {
  return (
    <div css={container}>
      <p>{message}</p>
    </div>
  );
}
