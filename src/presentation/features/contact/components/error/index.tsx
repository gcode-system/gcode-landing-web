import { container } from './styles';

export function FormErrorMessage({
  message,
}: {
  message: string;
}): React.ReactNode {
  if (!message) {
    return <></>;
  }

  return (
    <div css={container}>
      <p>{`❗️ ${message}`}</p>
    </div>
  );
}
