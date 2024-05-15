import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  padding-top: 10.4167vmax;
  padding-bottom: 6.25vmax;
  padding-left: max(4.8rem, 4.1667vw);
  padding-right: max(4.8rem, 4.1667vw);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 2.6rem;

  @media ${breakPoints.lgDown} {
    padding-bottom: 5.2vmax;
    padding-left: 5.1282vw;
    padding-right: 5.1282vw;

    gap: 1.6rem;
  }
`;

export const link = css`
  display: flex;
  align-items: center;
  gap: 0.4rem;

  @media ${breakPoints.lgDown} {
    gap: 0.2rem;
  }

  h1 {
    font-size: max(1.6rem, 1.33vw);
  }

  svg {
    position: relative;
    top: -0.1rem;
    width: max(1.6rem, 1.6vw);
    aspect-ratio: 1 / 1;
    fill: none;
  }

  path {
    stroke: #f37321;
    stroke-width: 1.5;
    stroke-linecap: square;
  }
`;

export const desc = css`
  display: flex;
  flex-direction: column;

  span {
    font-weight: 500;
    font-size: 3vw;
    line-height: 1.4;

    @media ${breakPoints.lgDown} {
      font-size: 5.25vw;
    }
  }
`;
