import { css } from '@emotion/react';

export const container = css`
  position: relative;
  height: min(max(4.2rem, 3vw), 75%);
  aspect-ratio: 360 / 131;

  a {
    display: inline-block;
    width: 100%;
    height: 100%;
  }
`;
