import { COMPANY_REVIEW_NAME } from '@/constants/company';
import { TmonMonsori } from '@/presentation/utils/font';
import { HomeReviewType } from '@infrastructure/dtos/home';
import { useRef } from 'react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';
import {
  brandInfo,
  comment,
  container,
  imagePlaceholder,
  interviewCard,
  logo,
  logoFallback,
  navigationButton,
  photo,
  photoWrap,
  slideContent,
  sliderWrap,
  titleWrap,
} from './styles';

const getReviewHref = (href?: string) => {
  const trimmedHref = href?.trim();
  if (!trimmedHref) return '';

  return /^https?:\/\//i.test(trimmedHref)
    ? trimmedHref
    : `https://${trimmedHref}`;
};

export function Review({
  isMobile,
  data,
}: {
  isMobile: boolean;
  data: HomeReviewType[];
}): React.ReactNode {
  const swiperRef = useRef<SwiperClass | null>(null);
  const hasMultipleSlides = data.length > 1;

  return (
    <section css={container}>
      <div css={titleWrap}>
        <p>Customer Interview</p>

        <h2>
          <span className="title-line">
            <span className={`${TmonMonsori.className} title-highlight`}>
              부.울.경
            </span>{' '}
            사장님들이
          </span>{' '}
          <span className="title-line">
            <span className={`${TmonMonsori.className} title-highlight`}>
              {COMPANY_REVIEW_NAME}
            </span>
            에 만족하시는 이유
          </span>
        </h2>
      </div>

      <div css={sliderWrap}>
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          modules={[Autoplay, Pagination]}
          spaceBetween={isMobile ? 16 : 80}
          slidesPerView={1}
          slidesPerGroup={1}
          centeredSlides
          loop={hasMultipleSlides}
          loopAdditionalSlides={2}
          speed={1000}
          autoplay={
            hasMultipleSlides
              ? {
                  delay: 6000,
                  disableOnInteraction: false,
                }
              : false
          }
          pagination={
            hasMultipleSlides
              ? {
                  clickable: true,
                }
              : false
          }
        >
          {data.map((item) => {
            const reviewHref = getReviewHref(item.href);
            const brandName = item.representative || item.name;
            const reviewCard = (
              <article css={interviewCard}>
                <div css={photoWrap}>
                  {item.imgUrl ? (
                    <img
                      src={item.imgUrl}
                      alt={`${brandName} 인터뷰`}
                      css={photo}
                    />
                  ) : (
                    <div css={imagePlaceholder}>
                      <span>{brandName.slice(0, 1)}</span>
                    </div>
                  )}
                </div>

                <div css={slideContent}>
                  <div css={brandInfo}>
                    {item.logoImgUrl ? (
                      <>
                        <img
                          src={item.logoImgUrl}
                          alt={`${brandName} 로고`}
                          css={logo}
                        />
                        <p>{brandName}</p>
                      </>
                    ) : (
                      <strong css={logoFallback}>{brandName}</strong>
                    )}
                  </div>

                  <p css={comment}>{item.comment}</p>
                </div>
              </article>
            );

            return (
              <SwiperSlide key={item.id}>
                {reviewHref ? (
                  <a
                    href={reviewHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${brandName} 리뷰 바로가기`}
                    style={{
                      display: 'block',
                      color: 'inherit',
                      textDecoration: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    {reviewCard}
                  </a>
                ) : (
                  reviewCard
                )}
              </SwiperSlide>
            );
          })}
        </Swiper>

        {hasMultipleSlides && (
          <>
            <button
              type="button"
              aria-label="이전 인터뷰"
              css={navigationButton('prev')}
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path d="M30 8L14 24L30 40" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="다음 인터뷰"
              css={navigationButton('next')}
              onClick={() => swiperRef.current?.slideNext()}
            >
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path d="M18 8L34 24L18 40" />
              </svg>
            </button>
          </>
        )}
      </div>
    </section>
  );
}
