import { COMPANY_NAME } from '@/constants/company';
import { HomePartnerType } from '@infrastructure/dtos/home';
import { TmonMonsori } from '@presentation/utils/font';
import Marquee from 'react-fast-marquee';
import {
  brand,
  container,
  desktopOnlySpace,
  items,
  marqueeItem,
  mobileOnlyBreak,
  title,
} from './styles';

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
      (rowIndex + 1) * rowItemLength,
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
        {'소형 매장부터'}
        <span css={desktopOnlySpace}> </span>
        <br css={mobileOnlyBreak} />
        {'대형 프랜차이즈까지'}
        <br />
        <span css={brand} className={TmonMonsori.className}>
          {COMPANY_NAME}
        </span>
        {'과 함께하는 브랜드'}
      </h1>
      <div css={items}>{rows}</div>
    </div>
  );
}
