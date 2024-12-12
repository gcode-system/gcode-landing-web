import { css } from '@emotion/react';

export const container = css`
  position: relative;
`;

export const swiper = css`
  width: 100vw;
  height: 100vh;

  .swiper-slide {
    cursor: pointer;
  }

  .swiper-button-prev,
  .swiper-button-next {
    margin-top: 0;
    transform: translateY(-50%);
    width: 10vw;
    height: auto;
    aspect-ratio: 1 / 1;
    color: #ffffff;
  }

  .swiper-button-prev {
    left: 0;
  }

  .swiper-button-next {
    right: 0;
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
