import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: relative;
  z-index: 1;
`;

export const slide = css`
  cursor: pointer;

  h1 {
    margin-top: 2.8rem;
    padding: 0 0.4rem;
    line-height: 1.25;
    font-weight: 500;
    font-size: max(2rem, 1.15vw);
  }

  p {
    margin-top: 1.6rem;
    padding: 0 0.4rem;
    font-size: max(1.7rem, 0.9vw);
    line-height: 1.45;
  }

  @media ${breakPoints.lgDown} {
    h1 {
      margin-top: 2.2rem;
      font-weight: 600;
    }

    p {
      margin-top: 1rem;
    }
  }
`;

export const image = css`
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 0.5rem;
  box-shadow: 0.2rem 0.2rem 0.4rem rgba(0, 0, 0, 0.2);
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;
