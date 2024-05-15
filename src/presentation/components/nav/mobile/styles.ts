import { css } from '@emotion/react';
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
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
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
    padding: 10rem 2rem 7.6rem;
    display: flex;
    flex-direction: column;
    gap: 3.6rem;

    &::before {
      content: '';
      position: fixed;
      top: 0;
      left: 0;
      width: ${mobileNavsWidth};
      height: ${mobileHeaderHeight};
      background: ${palette.white};
    }
  }
`;

export const content = css`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  white-space: nowrap;
`;

export const mainItemLink = css``;

export const mainItemTitle = css`
  font-weight: 700;
  font-size: 5.6vw;
`;

export const sub = css`
  padding-left: 2.6vw;
`;

export const subItems = css`
  display: flex;
  flex-direction: column;
`;

export const subItem = css`
  padding: 0.8rem 0;
`;

export const subActiveLink = css`
  font-weight: 600;
  color: #2d5af0;
`;

export const subItemLink = css``;

export const subItemTitle = css`
  font-size: 4.4vw;
`;

export const background = css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
  animation: ${backgroundFadeIn} 0.25s ease forwards;
  z-index: 1;
`;
