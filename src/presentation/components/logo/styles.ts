import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: relative;
  height: min(max(4.6rem, 2.35vw), 52.5%);
  aspect-ratio: 1.2631578947 / 1;

  a {
    display: inline-block;
    width: 100%;
    height: 100%;
  }
`;
