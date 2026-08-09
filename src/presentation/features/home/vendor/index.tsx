import { COMPANY_NAME } from '@/constants/company';
import Marquee from 'react-fast-marquee';
import { HomeVendorType } from '@infrastructure/dtos/home';
import { TmonMonsori } from '@presentation/utils/font';
import { container, items, marqueeItem, title } from './styles';

export function Vendor({ data }: { data: HomeVendorType[] }): React.ReactNode {
  const rowItemLength = 11;
  const numRows = Math.ceil(data.length / rowItemLength);

  const rows = Array.from({ length: numRows }, (_, rowIndex) => {
    const items = data.slice(
      rowIndex * rowItemLength,
      (rowIndex + 1) * rowItemLength,
    );
    const isEvenRow = rowIndex % 2 === 0;

    return (
      <div key={rowIndex}>
        <Marquee direction={isEvenRow ? 'left' : 'right'} speed={50}>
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
        <span className={TmonMonsori.className}>{COMPANY_NAME}</span>
        {'과 함께하는 파트너사'}
      </h1>

      <div css={items}>{rows}</div>
    </div>
  );
}
