import { css } from '@emotion/css';
import {
  desktopHeaderHeight,
  mobileHeaderHeight,
  mobileNavsAnimationDuration,
  mobileNavsAnimationFillMode,
  mobileNavsAnimationTimingFunction,
} from '@presentation/assets/styles/variables';
import { translateXByMobileNavsWidth } from '@presentation/assets/styles/keyframes';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  width: 100vw;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const containerWithPaddingTop = css`
  padding-top: ${desktopHeaderHeight};

  @media ${breakPoints.lgDown} {
    padding-top: ${mobileHeaderHeight};
  }
`;

export const main = css`
  position: relative;
  width: 100vw;
  min-height: 100vh;
  animation-duration: ${mobileNavsAnimationDuration};
  animation-timing-function: ${mobileNavsAnimationTimingFunction};
  animation-fill-mode: ${mobileNavsAnimationFillMode};
`;

export const mainTranslate = css`
  animation-name: ${translateXByMobileNavsWidth};
`;
