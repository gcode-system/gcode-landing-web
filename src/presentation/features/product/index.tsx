import { container } from './styles';

export function Product({ type }: { type: string }): React.ReactNode {
  const productType = (() => {
    switch (type) {
      case 'robot':
        return '로봇';
      case 'kiosk':
        return '키오스크';
      case 'table':
        return '테이블오더';
      case 'card':
        return '카드단말기';
      default:
        return '포스';
    }
  })();

  return (
    <div className={container}>
      <h1>제품소개 페이지 - {productType}</h1>
    </div>
  );
}
