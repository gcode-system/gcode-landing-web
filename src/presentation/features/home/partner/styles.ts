import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: relative;
  padding: 14rem 0 8rem;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  background: #ffffff;
  z-index: 1;

  @media ${breakPoints.lgDown} {
    padding: 8rem 0 6.4rem;
  }
`;

export const marqueeItem = css`
  position: relative;
  margin: 0 0.4rem;
  width: 10vw;
  aspect-ratio: 16 / 9;
  display: flex;

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    object-fit: cover;
  }

  @media ${breakPoints.lgDown} {
    width: 25vw;
  }
`;
