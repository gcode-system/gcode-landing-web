import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';
import {
  desktopPaddingHorizontal,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';

export const container = css`
  position: fixed;
  right: ${desktopPaddingHorizontal};
  bottom: 6rem;
  width: 20rem;
  display: flex;
  flex-direction: column-reverse;
  gap: 1.2rem;
  z-index: 10;

  @media ${breakPoints.xxxlDown} {
    width: 17.2rem;
  }

  @media ${breakPoints.xxlDown} {
    width: 15.6rem;
  }

  @media ${breakPoints.lgDown} {
    /* mobile */
    right: ${mobilePaddingHorizontal};
    bottom: 4.4rem;
    gap: 0.8rem;
    width: 10.8rem;
  }
`;
