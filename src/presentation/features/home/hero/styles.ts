import { css } from '@emotion/css';
import { chevronUpDown } from '@presentation/assets/styles/keyframes';
import { palette } from '@presentation/assets/styles/palette';
import { breakPoints } from '@presentation/assets/styles/responsive';
import {
  introMaskHeight,
  mobileIntroScaleUpSize,
  mobileMaskGap,
} from '@presentation/assets/styles/variables';

export const container = css`
  position: relative;
  width: 100vw;
  height: 100vh;
  z-index: 1;

  // temp
  /* opacity: 0.5; */
`;

export const maskSvg = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`;

export const intro = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #ffffff;
  z-index: 1;
`;

export const messages = css`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4rem;

  @media ${breakPoints.lgDown} {
    gap: ${mobileMaskGap}rem;
  }

  span {
    position: relative;
    top: 0.2rem;
    display: inline-block;
    white-space: break-spaces;

    @media ${breakPoints.lgDown} {
      white-space: unset;
    }
  }

  b {
    font-weight: 700;
    color: #2d5af0;
  }
`;

export const message = css`
  position: relative;
  overflow: hidden;
`;

export const group = css`
  display: flex;
  height: ${`${introMaskHeight}vw`};
  font-size: ${`${introMaskHeight}vw`};

  @media ${breakPoints.lgDown} {
    flex-direction: column;
    align-items: center;
    gap: ${mobileMaskGap}rem;
    height: unset;
    font-size: ${`${introMaskHeight * mobileIntroScaleUpSize}vw`};
  }
`;

export const fluidMessage = css`
  display: flex;

  div:nth-of-type(1) {
    margin-left: 0.45vw;
    margin-right: 0.45vw;

    @media ${breakPoints.lgDown} {
      margin-left: unset;
      margin-right: 2.5vw;
    }
  }
`;

export const content = css`
  position: relative;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #000000;
  z-index: 2;
`;

export const videoBackground = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  object-fit: cover;
  object-position: center;
  z-index: -2;

  @media ${breakPoints.lgDown} {
    object-position: 75%;
  }
`;

export const blend = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.35);
  z-index: -1;
`;

export const slogan = css`
  position: absolute;
  left: 0;
  bottom: 15.6rem;

  @media ${breakPoints.lgDown} {
    bottom: 10rem;
  }

  span {
    font-size: 7.2rem;
    font-weight: 500;
    color: #ffffff;

    @media ${breakPoints.lgDown} {
      line-height: 145%;
      word-break: keep-all;
      font-size: 7.4vw;
    }
  }
`;

export const chevron = css`
  position: absolute;
  bottom: 6rem;
  left: 50%;
  transform: translateX(-50%);

  @media ${breakPoints.lgDown} {
    bottom: 4.4rem;
  }

  svg {
    width: 2.4vw;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    fill: ${palette.white};
    animation: ${chevronUpDown} 2s infinite;
    will-change: transform;

    @media ${breakPoints.lgDown} {
      width: 3.2rem;
    }
  }
`;
