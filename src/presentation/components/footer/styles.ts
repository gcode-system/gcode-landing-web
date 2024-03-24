import { css } from '@emotion/css';
import {
  mobileNavsAnimationDuration,
  mobileNavsAnimationFillMode,
  mobileNavsAnimationTimingFunction,
} from '@presentation/assets/styles/variables';
import { translateXByMobileNavsWidth } from '@presentation/assets/styles/keyframes';

export const container = (isTranslateXByMobileNavsWidth: boolean) => css`
  position: relative;
  width: 100vw;
  animation-name: ${isTranslateXByMobileNavsWidth
    ? translateXByMobileNavsWidth
    : 'none'};
  animation-duration: ${mobileNavsAnimationDuration};
  animation-timing-function: ${mobileNavsAnimationTimingFunction};
  animation-fill-mode: ${mobileNavsAnimationFillMode};
`;
