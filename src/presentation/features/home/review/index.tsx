import { useMedia } from 'react-use';
import { SwiperSlide } from 'swiper/react';
import { ReviewType } from '@infrastructure/dtos/home';
import { Slide } from '@presentation/components/slide';
import { container, slide } from './styles';

export function Review({ data }: { data: ReviewType[] }): React.ReactNode {
  const isMobile = useMedia('(max-width: 991px)', false);
  const isTablet = useMedia(
    '(max-width: 1199px) and (min-width: 992px)',
    false
  );
  const slidesPerView = isMobile ? 2 : isTablet ? 3 : 4;

  return (
    <div className={container}>
      <Slide
        title="💬 실제 사용 후기"
        dataLength={data.length}
        slidesPerView={slidesPerView}
        useAutoplay
        delay={2700}
        useLoop
        useNavigation={false}
      >
        {data.map((item) => (
          <SwiperSlide key={item.id}>
            <div className={slide}>
              <h1>{item.name}</h1>
              <p>{item.comment}</p>
            </div>
          </SwiperSlide>
        ))}
      </Slide>
    </div>
  );
}
