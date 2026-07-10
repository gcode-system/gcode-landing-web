import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  padding-top: 8.4rem;
  padding-bottom: 6.25vmax;
  padding-left: max(4.8rem, 4.1667vw);
  padding-right: max(4.8rem, 4.1667vw);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 2.6rem;
  word-break: keep-all;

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
  gap: 0.8rem;

  h1 {
    font-weight: 800;
    font-size: max(1.6rem, 5.8vw);
  }

  svg {
    position: relative;
    top: -0.1rem;
    width: max(8.4vw, 3.3vw);
    aspect-ratio: 1 / 1;
    fill: none;
  }

  path {
    stroke: #f37321;
    stroke-width: 1.5;
    stroke-linecap: square;
  }

  @media ${breakPoints.lgDown} {
    gap: 0.2rem;

    h1 {
      font-weight: 800;
      font-size: 9vw;
    }
  }
`;

export const desc = css`
  display: flex;
  flex-direction: column;

  span {
    font-weight: 600;
    font-size: 3.3vw;
    line-height: 1.4;

    @media ${breakPoints.lgDown} {
      font-size: 5.2vw;
    }
  }
`;
