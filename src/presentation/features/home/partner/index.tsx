import Marquee from 'react-fast-marquee';
import { HomePartnerType } from '@infrastructure/dtos/home';
import { container, items, marqueeItem, title } from './styles';

export function Partner({
  data,
}: {
  data: HomePartnerType[];
}): React.ReactNode {
  const rowItemLength = 10;
  const numRows = Math.ceil(data.length / rowItemLength);

  const rows = Array.from({ length: numRows }, (_, rowIndex) => {
    const items = data.slice(
      rowIndex * rowItemLength,
      (rowIndex + 1) * rowItemLength
    );
    const isEvenRow = rowIndex % 2 === 0;

    return (
      <div key={rowIndex}>
        <Marquee direction={isEvenRow ? 'right' : 'left'} speed={50}>
          {items.map((item) => (
            <div key={item.id} css={marqueeItem}>
              <img src={item.imgUrl} alt={item.id} />
            </div>
          ))}
        </Marquee>
      </div>
    );
  });

  return (
    <div css={container}>
      <h1 css={title}>
        대형 매장부터 소형 매장까지 지코드를 믿고 함께하는 브랜드
      </h1>
      <div css={items}>{rows}</div>
    </div>
  );
}
