import { css } from '@emotion/css';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: relative;
  z-index: 1;

  .swiper-slide {
    cursor: pointer;
  }
`;

const tailSize = 1.6;

export const slide = css`
  position: relative;
  height: 100%;
  padding: 3.6rem 3.2rem;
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
    font-size: 2.2rem;
  }

  p {
    margin-top: 1.2rem;
    font-size: 1.8rem;
    line-height: 1.6;
  }

  @media ${breakPoints.lgDown} {
    padding: 2.4rem 2.2rem;

    h1 {
      margin-top: 2.2rem;
      font-size: 2rem;
    }

    p {
      margin-top: 1rem;
      font-size: 1.6rem;
    }
  }
`;

export const rating = css`
  span {
    font-size: 2.6rem;
    letter-spacing: 0.4rem;

    @media ${breakPoints.lgDown} {
      font-size: 1.8rem;
    }
  }
`;
