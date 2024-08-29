import { css } from '@emotion/react';
import {
  desktopHeaderHeight,
  mobileHeaderHeight,
} from '@presentation/assets/styles/variables';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { palette } from '@presentation/assets/styles/palette';

export const container = css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  transition: all 0.2s ease;
  will-change: transform;
  overflow: hidden;
  z-index: 10;

  img {
    transition: all 0.2s ease;
  }

  &.active {
    background: ${palette.white};
    color: ${palette.black};

    &::before {
      content: '';
      position: absolute;
      top: ${desktopHeaderHeight};
      left: 0;
      width: 100%;
      height: 0.1rem;
      background: ${palette.gray};
    }

    img {
      filter: unset;
    }
  }
`;

export const initContainer = css`
  transform: translate(0);
`;

export const hiddenContainer = css`
  transform: translateY(-100%);
`;

export const appearContainer = css`
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(40px);
  color: ${palette.black};

  img {
    filter: unset;
  }
`;

export const scrollTopContainer = css`
  background: transparent;
  backdrop-filter: unset;
  color: ${palette.white};
  /* transition: unset; */

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      to bottom,
      rgba(0, 0, 0, 0.3) 5%,
      rgba(0, 0, 0, 0) 100%
    );
  }

  img {
    filter: brightness(10);
  }
`;

export const mobileImageFilterUnsetContainer = css`
  img {
    filter: unset;
  }
`;

export const content = css`
  position: relative;
  height: ${desktopHeaderHeight};
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media ${breakPoints.lgDown} {
    height: ${mobileHeaderHeight};
  }
`;

export const mobileTelButton = css`
  display: none;
`;

export const activeMobileTelButton = css`
  @media ${breakPoints.lgDown} {
    position: absolute;
    top: 50%;
    right: 20vw;
    transform: translateY(-50%);
    display: flex;
    justify-content: center;
    align-items: center;
    background: red;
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
