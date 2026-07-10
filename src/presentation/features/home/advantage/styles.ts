import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';
import {
  desktopPaddingHorizontal,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';

export const container = css`
  padding: 12.6rem ${desktopPaddingHorizontal} 1.2rem;
  background: #ffffff;

  @media ${breakPoints.lgDown} {
    padding: 7.2rem ${mobilePaddingHorizontal} 0;
  }
`;

export const img = css`
  width: 100%;
`;

export const desktopImg = css`
  display: block;

  @media ${breakPoints.lgDown} {
    display: none;
  }
`;

export const mobileImg = css`
  display: none;

  @media ${breakPoints.lgDown} {
    display: block;
  }
`;
