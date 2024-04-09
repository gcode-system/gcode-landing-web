import { css } from '@emotion/css';

export const container = css`
  position: relative;
  z-index: 1;

  .swiper-slide {
    cursor: pointer;
  }
`;

export const slide = css`
  h1 {
    margin-top: 2.4rem;
    font-weight: 500;
    font-size: 2.6rem;
  }

  p {
    margin-top: 2rem;
    font-size: 2rem;
    line-height: 1.45;
  }
`;
