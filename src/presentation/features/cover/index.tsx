import { useRef } from 'react';
import Head from 'next/head';

import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { container, image, slide, swiper } from './styles';
import { PosCoverType } from '@infrastructure/dtos/cover';

export function Cover({ data }: { data: PosCoverType[] }): React.ReactNode {
  const swiperRef = useRef<SwiperClass | null>(null);

  const handleSlideChange = (swiper: SwiperClass) => {
    const currentIndex = swiper.realIndex;
    const currentDuration = data[currentIndex].duration * 1000;

    if (swiper.params.autoplay && typeof swiper.params.autoplay !== 'boolean') {
      swiper.params.autoplay.delay = currentDuration;
      swiper.autoplay.start();
    }
  };

  return (
    <>
      <Head>
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      </Head>

      <div css={container}>
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={handleSlideChange}
          centeredSlides={true}
          autoplay={{
            disableOnInteraction: false,
          }}
          pagination={{
            dynamicBullets: true,
          }}
          navigation={true}
          loop={true}
          modules={[Autoplay, Pagination, Navigation]}
          css={swiper}
        >
          {data.map((item: PosCoverType) => (
            <SwiperSlide key={item.id}>
              <div
                css={slide}
                onClick={() => {
                  const screenWidth = window.innerWidth;
                  const screenHeight = window.innerHeight;

                  const aspectRatio = screenWidth / screenHeight;

                  const width = screenWidth * 0.85;
                  const height = width / aspectRatio;

                  const left = window.screenX + (screenWidth - width) / 2;
                  const top = window.screenY + (screenHeight - height) / 2;

                  const newWindow = window.open(
                    '',
                    '_blank',
                    `width=${width},height=${height},left=${left},top=${top}`,
                  );

                  if (newWindow) {
                    newWindow.document.write(`
                    <!DOCTYPE html>
                    <html lang="ko">
                    <head>
                      <meta charset="UTF-8">
                      <meta name="viewport" content="width=device-width, initial-scale=1.0">
                      <title>${item.title}</title>
                    </head>
                    <body style="margin:0; padding:0; display:flex; justify-content:center; align-items:center; height:100vh;">
                      <iframe 
                        src="${item.href}" 
                        style="width:100%; height:100%; border:none;">
                      </iframe>
                    </body>
                    </html>
                  `);

                    newWindow.document.close();
                  }
                }}
              >
                <img src={item.imgUrl} alt={item.title} css={image} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
