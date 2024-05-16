import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const content = css`
  margin-top: 1.8vw;

  img {
    width: 100%;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 4vw;
  }
`;
