import { css } from '@emotion/react';

export const container = css`
  position: relative;
`;

export const swiper = css`
  width: 100vw;
  height: 100vh;

  .swiper-button-prev,
  .swiper-button-next {
    color: #ffffff;
  }

  .swiper-button-prev {
    left: 3vw;
  }

  .swiper-button-next {
    right: 3vw;
  }

  .swiper-pagination-bullets {
    bottom: 4vh;
  }

  .swiper-pagination-bullet {
    background: rgba(255, 255, 255, 0.5);
    opacity: 1;
  }

  .swiper-pagination-bullet-active {
    background: rgba(255, 255, 255, 1);
  }
`;

export const slide = css`
  position: relative;
  width: 100%;
  height: 100%;
`;

export const image = css`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
