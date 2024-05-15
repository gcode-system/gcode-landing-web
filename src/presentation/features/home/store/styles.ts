import { css } from '@emotion/react';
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
    height: 50%;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  }

  p {
    margin-top: 2rem;
    line-height: 1.45;
  }

  @media ${breakPoints.lgDown} {
    &::before {
      height: 60%;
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

export const content = css`
  position: absolute;
  bottom: 1.4vw;
  left: 1.4vw;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  z-index: 1;

  span {
    font-size: max(1.3rem, 0.6vw);
    color: #ffffff;
  }

  h1 {
    font-weight: 500;
    font-size: max(1.6rem, 0.75vw);
    color: #ffffff;
  }

  @media ${breakPoints.lgDown} {
    bottom: 1.6rem;
    left: 1.6rem;
    gap: 0.7rem;
  }
`;
