import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const content = css`
  margin: 0 auto;
  margin-top: 4vw;
  max-width: 767px;
  border: 1px solid #eeeeee;

  img {
    width: 100%;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 6vw;
    border: none;
  }
`;
