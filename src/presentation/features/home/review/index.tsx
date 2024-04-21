import { useEffect, useRef } from 'react';
import { useMedia } from 'react-use';
import { SwiperSlide } from 'swiper/react';
import { ReviewType } from '@infrastructure/dtos/home';
import { Slide } from '@presentation/components/slide';
import { container, rating, slide } from './styles';

export function Review({ data }: { data: ReviewType[] }): React.ReactNode {
  const isMobile = useMedia('(max-width: 991px)', false);
  const isTablet = useMedia(
    '(max-width: 1199px) and (min-width: 992px)',
    false
  );
  const slidesPerView = isMobile ? 2 : isTablet ? 3 : 4;
  const swiperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const adjustSlideHeight = () => {
      const swiper = swiperRef.current;
      if (swiper) {
        const slides = swiper.getElementsByClassName(
          'swiper-slide'
        ) as HTMLCollectionOf<HTMLElement>;
        let maxHeight = 0;
        Array.from(slides).forEach((slide) => {
          const height = slide.offsetHeight;
          if (height > maxHeight) {
            maxHeight = height;
          }
        });
        Array.from(slides).forEach((slide) => {
          slide.style.height = `${maxHeight}px`;
        });
      }
    };

    adjustSlideHeight();
    window.addEventListener('resize', adjustSlideHeight);
    return () => window.removeEventListener('resize', adjustSlideHeight);
  }, [data]);

  return (
    <div className={container} ref={swiperRef}>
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
              <ul className={rating}>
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
