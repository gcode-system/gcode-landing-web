import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  margin-top: 1.2vw;

  p {
    font-weight: 500;
    font-size: max(1.6rem, 0.8vw);
  }

  @media ${breakPoints.lgDown} {
    margin-top: 6.4vw;
  }
`;
