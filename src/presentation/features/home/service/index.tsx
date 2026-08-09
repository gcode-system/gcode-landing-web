import { COMPANY_NAME } from '@/constants/company';
import { useMedia } from 'react-use';
import { SwiperSlide } from 'swiper/react';
import { HomeServiceType } from '@infrastructure/dtos/home';
import { Slide } from '@presentation/components/slide';
import { TmonMonsori } from '@presentation/utils/font';
import { container, image, slide } from './styles';

export function Service({
  isMobile,
  data,
}: {
  isMobile: boolean;
  data: HomeServiceType[];
}): React.ReactNode {
  const isTablet = useMedia(
    '(max-width: 1199px) and (min-width: 992px)',
    false,
  );
  const slidesPerView = isMobile ? 1.25 : isTablet ? 2 : 3;

  return (
    <div css={container}>
      <Slide
        title={
          <h1>
            🙌 <span className={TmonMonsori.className}>{COMPANY_NAME}</span>의
            서비스
          </h1>
        }
        dataLength={data.length}
        useMobileCarousel={!isMobile}
        slidesPerView={slidesPerView}
        useNavigation={!isMobile && data.length > slidesPerView}
      >
        {data.map((item) => (
          <SwiperSlide key={item.id}>
            <div css={slide}>
              <div css={image}>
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
