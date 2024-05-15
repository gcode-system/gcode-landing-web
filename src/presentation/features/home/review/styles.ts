import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: relative;
  z-index: 1;

  .swiper-slide {
    cursor: pointer;
    height: auto;
  }
`;

const tailSize = 1.6;

export const slide = css`
  position: relative;
  height: 100%;
  padding: 3.6rem 3.2rem 4.8rem;
  background: #f7f7f7;
  border-radius: 0.6rem;

  &::before {
    content: '';
    position: absolute;
    bottom: -${tailSize}rem;
    right: 5.2rem;
    width: ${tailSize * 2}rem;
    aspect-ratio: 1 / 1;
    background: #f7f7f7;
    border-right: 0.1rem solid transparent;
    border-bottom: 0.1rem solid transparent;
    transform: rotate(45deg);
  }

  h1 {
    margin-top: 2.4rem;
    font-weight: 500;
    font-size: max(2rem, 0.95vw);
  }

  p {
    margin-top: 1.2rem;
    font-size: max(1.6rem, 0.75vw);
    line-height: 1.7;
  }

  @media ${breakPoints.lgDown} {
    padding: 2.4rem 2.2rem 2.8rem;

    h1 {
      margin-top: 2.2rem;
    }
  }
`;

export const rating = css`
  span {
    font-size: max(1.8rem, 0.9vw);
    letter-spacing: 0.4rem;
  }
`;
