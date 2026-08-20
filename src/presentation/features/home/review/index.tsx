import { useRef } from 'react';
import { useMediaQuery } from '@/hooks/use-media-query';
import { SwiperSlide } from 'swiper/react';
import { HomeReviewType } from '@infrastructure/dtos/home';
import { Slide } from '@presentation/components/slide';
import { container, rating, slide } from './styles';

export function Review({
  isMobile,
  data,
}: {
  isMobile: boolean;
  data: HomeReviewType[];
}): React.ReactNode {
  const isTablet = useMediaQuery(
    '(min-width: 992px) and (max-width: 1199px)',
  );
  const slidesPerView = isMobile ? 1.25 : isTablet ? 3 : 4;
  const swiperRef = useRef<HTMLDivElement | null>(null);

  return (
    <div css={container} ref={swiperRef}>
      <Slide
        title={<h1>💬 실제 사용 후기</h1>}
        dataLength={data.length}
        slidesPerView={slidesPerView}
        useAutoplay
        delay={2700}
        useLoop
        useNavigation={data.length > slidesPerView}
      >
        {data.map((item) => (
          <SwiperSlide key={item.id}>
            <div css={slide}>
              <ul css={rating}>
                <li>
                  <span>{item.rating}</span>
                </li>
              </ul>
              <h1>{item.name}</h1>
              <p>{item.comment}</p>
            </div>
          </SwiperSlide>
        ))}
      </Slide>
    </div>
  );
}
