import { COMPANY_NAME } from '@/constants/company';
import { HomePartnerType } from '@infrastructure/dtos/home';
import { TmonMonsori } from '@presentation/utils/font';
import Marquee from 'react-fast-marquee';
import {
  container,
  desktopHeadline,
  headingGroup,
  headline,
  headlineBrand,
  items,
  marqueeItem,
  mobileHeadline,
} from './styles';

export function Partner({
  data,
}: {
  data: HomePartnerType[];
}): React.ReactNode {
  const rowCount = 2;
  const rowItemLength = Math.ceil(data.length / rowCount);

  const rows = Array.from({ length: rowCount }, (_, rowIndex) => {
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
      <div css={headingGroup}>
        <h2 css={[headline, desktopHeadline]}>
          {'소형 매장부터 대형 프랜차이즈까지'}
          <br />
          <span css={headlineBrand} className={`${TmonMonsori.className}`}>
            {'3만5천 가맹점이 선택한 '}
            {COMPANY_NAME}
          </span>
        </h2>

        <h2 css={[headline, mobileHeadline]}>
          {'소형 매장부터'}
          <br />
          {'대형 프랜차이즈까지'}
          <br />
          <span css={headlineBrand} className={`${TmonMonsori.className}`}>
            {'3만5천 가맹점이 선택한 '}
            {COMPANY_NAME}
          </span>
        </h2>

        {/* 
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
         */}
      </div>

      <div css={items}>{rows}</div>
    </div>
  );
}
