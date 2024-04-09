import { SwiperSlide } from 'swiper/react';
import { CompareType } from '@infrastructure/dtos/home';
import { Slide } from '@presentation/components/slide';
import { container, slide } from './styles';

export function Compare({ data }: { data: CompareType[] }): React.ReactNode {
  const slidesPerView = 2;

  return (
    <div className={container}>
      <Slide
        title="👀 렌탈 및 온라인 비교"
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
            </div>
          </SwiperSlide>
        ))}
      </Slide>
    </div>
  );
}
