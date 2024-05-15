import { css } from '@emotion/react';
import {
  mobileNavsAnimationDuration,
  mobileNavsAnimationFillMode,
  mobileNavsAnimationTimingFunction,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';
import { translateXByMobileNavsWidth } from '@presentation/assets/styles/keyframes';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const main = css`
  position: relative;
  width: 100vw;
  min-height: 100vh;
  min-height: calc(var(--vh, 1vh) * 100);
  animation-duration: ${mobileNavsAnimationDuration};
  animation-timing-function: ${mobileNavsAnimationTimingFunction};
  animation-fill-mode: ${mobileNavsAnimationFillMode};
`;

export const mainTranslate = css`
  animation-name: ${translateXByMobileNavsWidth};
`;

export const widthPaddingVertical = css`
  padding-top: 16.4rem;
  padding-bottom: 16.4rem;

  @media ${breakPoints.lgDown} {
    padding-top: 9.8rem;
    padding-bottom: 9.8rem;
  }
`;

export const widthPaddingHorizontal = css`
  padding-left: 8.3333vw;
  padding-right: 8.3333vw;

  @media ${breakPoints.lgDown} {
    padding-left: ${mobilePaddingHorizontal};
    padding-right: ${mobilePaddingHorizontal};
  }
`;
