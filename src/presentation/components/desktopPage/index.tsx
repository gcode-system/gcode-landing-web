import { container } from './styles';

export function DesktopPage(): React.ReactNode {
  return (
    <div css={container}>
      <span>😿</span>
      <p>{`관리자 페이지는\n데스크탑 전용 페이지입니다.`}</p>
    </div>
  );
}
