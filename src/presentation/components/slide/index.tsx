import { useRef, useState } from 'react';
import Link from 'next/link';
import { useMediaQuery } from '@/hooks/use-media-query';
import { Swiper, SwiperClass } from 'swiper/react';
import { Autoplay, Grid } from 'swiper/modules';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { SlideProps } from './types';
import { container, header, listItems, more, navigation } from './styles';

export function Slide(props: SlideProps): React.ReactNode {
  const {
    title,
    dataLength = 0,
    useMobileCarousel = true,
    slidesPerView,
    useAutoplay = false,
    delay = 2500,
    useLoop = false,
    useNavigation = false,
    useGridLayout = false,
    moreButtonUrl,
    children,
  } = props;

  const swiperRef = useRef<SwiperClass | null>(null);
  const isMobile = useMediaQuery(breakPoints.lgDown);
  const [isBeginning, setIsBeginning] = useState<boolean>(true);
  const [isEnd, setIsEnd] = useState<boolean>(false);

  const autoplayOptions = {
    delay,
    disableOnInteraction: false,
  };

  const handleSwiperUpdate = () => {
    if (swiperRef.current) {
      setIsBeginning(swiperRef.current.isBeginning);
      setIsEnd(swiperRef.current.isEnd);
    }
  };

  return (
    <div css={container}>
      <div css={header}>
        {title}

        {useNavigation && (
          <div css={navigation}>
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              disabled={isBeginning}
            >
              <svg viewBox="0 0 24 24">
                <path d="M19.5 12H3.26001" />
                <path d="M12 20L20 12L12 4" />
              </svg>
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              disabled={isEnd}
            >
              <svg viewBox="0 0 24 24">
                <path d="M19.5 12H3.26001" />
                <path d="M12 20L20 12L12 4" />
              </svg>
            </button>
          </div>
        )}

        {moreButtonUrl && dataLength > slidesPerView && (
          <div css={more}>
            <Link href={moreButtonUrl} target="_blank">
              <p>더보기</p>
              <svg viewBox="0 0 32 32">
                <path d="M22 16L12 26L10.6 24.6L19.2 16L10.6 7.4L12 6L22 16Z" />
              </svg>
            </Link>
          </div>
        )}
      </div>

      {useMobileCarousel ? (
        <Swiper
          onInit={(swiper) => {
            swiperRef.current = swiper;
            handleSwiperUpdate();
          }}
          onSlideChange={handleSwiperUpdate}
          spaceBetween={isMobile ? 30 : 60}
          slidesPerView={useGridLayout ? 2 : slidesPerView}
          modules={useGridLayout ? [Grid, Autoplay] : [Autoplay]}
          autoplay={useAutoplay ? autoplayOptions : false}
          loop={useLoop}
          grid={useGridLayout ? { rows: 2, fill: 'row' } : undefined}
        >
          {children}
        </Swiper>
      ) : (
        <div css={listItems}>{children}</div>
      )}
    </div>
  );
}
