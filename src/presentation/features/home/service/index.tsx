import { useMedia } from 'react-use';
import { SwiperSlide } from 'swiper/react';
import { ServiceType } from '@infrastructure/dtos/home';
import { Slide } from '@presentation/components/slide';
import { container, image, slide } from './styles';

export function Service({ data }: { data: ServiceType[] }): React.ReactNode {
  const isMobile = useMedia('(max-width: 991px)', false);
  const isTablet = useMedia(
    '(max-width: 1199px) and (min-width: 992px)',
    false
  );
  const slidesPerView = isMobile ? 1.25 : isTablet ? 2 : 3;

  return (
    <div className={container}>
      <Slide
        title="🙌 지코드의 서비스"
        dataLength={data.length}
        slidesPerView={slidesPerView}
        useNavigation={data.length > slidesPerView}
      >
        {data.map((item) => (
          <SwiperSlide key={item.id}>
            <div className={slide}>
              <div className={image}>
                <img src={item.imgUrl} alt={item.title} />
              </div>
              <h1>{item.title}</h1>
              <p>{item.desc}</p>
            </div>
          </SwiperSlide>
        ))}
      </Slide>
    </div>
  );
}
