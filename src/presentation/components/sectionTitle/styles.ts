import { css } from '@emotion/css';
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
    padding-left: 5.1282vw;
    padding-right: 5.1282vw;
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
    font-size: 2.4rem;

    @media ${breakPoints.lgDown} {
      font-size: 1.4rem;
    }
  }

  svg {
    width: 2.4rem;
    aspect-ratio: 1 / 1;
    fill: none;

    @media ${breakPoints.lgDown} {
      width: 1.8rem;
    }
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
    font-size: 6rem;
    font-weight: 500;
    line-height: 1.4;

    @media ${breakPoints.lgDown} {
      font-size: 2rem;
    }
  }
`;
