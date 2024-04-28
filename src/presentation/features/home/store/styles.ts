import { css } from '@emotion/css';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: relative;
  z-index: 1;

  .swiper-slide {
    cursor: pointer;
  }
`;

export const slide = css`
  position: relative;
  border-radius: 0.5rem;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 40%;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  }

  h1 {
    position: absolute;
    bottom: 1.4vw;
    left: 1.4vw;
    z-index: 1;
    font-weight: 500;
    font-size: max(1.5rem, 0.95vw);
    color: #ffffff;
  }

  p {
    margin-top: 2rem;
    line-height: 1.45;
  }

  @media ${breakPoints.lgDown} {
    h1 {
      bottom: 2rem;
      left: 2rem;
    }
  }
`;

export const image = css`
  width: 100%;
  aspect-ratio: 4 / 3;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;
