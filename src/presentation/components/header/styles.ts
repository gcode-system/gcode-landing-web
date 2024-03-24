import { css } from '@emotion/css';
import {
  desktopHeaderHeight,
  mobileHeaderHeight,
} from '@presentation/assets/styles/variables';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  transition: transform 0.2s ease;
  will-change: transform;
  z-index: 10;
`;

export const hiddenContainer = css`
  transform: translateY(-100%);
`;

export const transparentContainer = css`
  background: transparent;
`;

export const opacityContainer = css`
  background: hsla(0, 0%, 100%, 0.9);
`;

export const content = css`
  position: relative;
  height: ${desktopHeaderHeight};
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media ${breakPoints.lgDown} {
    padding: 0 2rem;
    height: ${mobileHeaderHeight};
  }
`;

export const hamburger = css`
  -webkit-tap-highlight-color: transparent !important;
  position: relative;
  right: -0.8rem;
  display: none;

  @media ${breakPoints.lgDown} {
    display: block;
  }
`;
