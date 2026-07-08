import { HomeComparisonType } from '@infrastructure/dtos/home';
import { Slide } from '@presentation/components/slide';
import { SwiperSlide } from 'swiper/react';
import { container, detail, slide, title } from './styles';

export function Comparison({
  isMobile,
  data,
}: {
  isMobile: boolean;
  data: HomeComparisonType[];
}): React.ReactNode {
  const slidesPerView = isMobile ? 1 : 2;

  return (
    <div css={container}>
      <Slide
        title={<h1>🙌 안심케어 서비스 안내</h1>}
        dataLength={data.length}
        useMobileCarousel={!isMobile}
        slidesPerView={slidesPerView}
        useNavigation={!isMobile && data.length > slidesPerView}
      >
        {data.map((item) => (
          <SwiperSlide key={item.id}>
            <div css={slide}>
              <div css={title}>
                <h1>{item.title}</h1>
                <p>{item.desc}</p>
              </div>
              <ul css={detail}>
                <li>
                  <h2>{item.item_1_title}</h2>
                  <span>{item.item_1_desc}</span>
                </li>
                <li>
                  <h2>{item.item_2_title}</h2>
                  <span>{item.item_2_desc}</span>
                </li>
                <li>
                  <h2>{item.item_3_title}</h2>
                  <span>{item.item_3_desc}</span>
                </li>
                <li>
                  <h2>{item.item_4_title}</h2>
                  <span>{item.item_4_desc}</span>
                </li>
              </ul>
            </div>
          </SwiperSlide>
        ))}
      </Slide>
    </div>
  );
}
