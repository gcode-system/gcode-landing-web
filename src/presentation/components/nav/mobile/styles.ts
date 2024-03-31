import { css } from '@emotion/css';
import {
  mobileHeaderHeight,
  mobileNavsAnimationDuration,
  mobileNavsAnimationFillMode,
  mobileNavsAnimationTimingFunction,
  mobileNavsWidth,
} from '@presentation/assets/styles/variables';
import {
  backgroundFadeIn,
  widthExpand,
} from '@presentation/assets/styles/keyframes';
import { palette } from '@presentation/assets/styles/palette';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: fixed;
  max-width: ${mobileNavsWidth};
  /* height: calc(100vh - ${mobileHeaderHeight}); */
  height: 100vh;
  padding: 4.8rem 2rem 7.6rem;
  border-right: 0.1rem solid ${palette.gray};
  background: ${palette.white};
  overflow-x: hidden;
  overflow-y: scroll;
  animation-name: ${widthExpand};
  animation-duration: ${mobileNavsAnimationDuration};
  animation-timing-function: ${mobileNavsAnimationTimingFunction};
  animation-fill-mode: ${mobileNavsAnimationFillMode};
  z-index: 2;

  @media ${breakPoints.lgDown} {
    padding: 8.8rem 2rem 7.6rem;
  }
`;

export const content = css`
  display: flex;
  flex-direction: column;
  white-space: nowrap;
`;

export const mainItemLink = css``;

export const mainItemTitle = css``;

export const sub = css`
  padding-left: 2rem;
`;

export const subItems = css`
  display: flex;
  flex-direction: column;
`;

export const subItem = css``;

export const subItemLink = css``;

export const subItemTitle = css``;

export const background = css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  animation: ${backgroundFadeIn} 0.25s ease forwards;
  z-index: 1;
`;
