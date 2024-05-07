import Link from 'next/link';
import { useMedia } from 'react-use';
import { SwiperSlide } from 'swiper/react';
import { StoreType } from '@infrastructure/dtos/home';
import { Slide } from '@presentation/components/slide';
import { container, content, image, slide } from './styles';

export function Store({ data }: { data: StoreType[] }): React.ReactNode {
  const isMobile = useMedia('(max-width: 991px)', false);
  const isTablet = useMedia(
    '(max-width: 1199px) and (min-width: 992px)',
    false
  );

  const slidesPerView = isMobile ? 2 : isTablet ? 3 : 4;

  return (
    <div className={container}>
      <Slide
        title="🤝 지코드의 가맹점"
        dataLength={data.length}
        slidesPerView={slidesPerView}
        useAutoplay
        useLoop
        useNavigation={false}
        moreButtonUrl="https://blog.naver.com/gcodenet"
      >
        {data.map((item) => (
          <SwiperSlide key={item.id}>
            <Link href={item.href} target="_blank">
              <div className={slide}>
                <div className={image}>
                  <img src={item.imgUrl} alt={item.imgUrl} />
                </div>
                <div className={content}>
                  <span>{item.type}</span>
                  <h1>{item.name}</h1>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Slide>
    </div>
  );
}
