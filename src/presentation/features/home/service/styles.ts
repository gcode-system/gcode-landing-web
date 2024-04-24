import { css } from '@emotion/css';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: relative;
  z-index: 1;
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

  @media ${breakPoints.lgDown} {
    h1 {
      margin-top: 2.2rem;
      font-weight: 600;
      font-size: 2rem;
    }

    p {
      margin-top: 1.2rem;
      font-size: 1.7rem;
    }
  }
`;

export const image = css`
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 0.5rem;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;
