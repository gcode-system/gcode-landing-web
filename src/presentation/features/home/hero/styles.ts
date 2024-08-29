import { css } from '@emotion/react';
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
  height: calc(var(--vh, 1vh) * 100);
  z-index: 1;
`;

export const zIndexMaxContainer = css`
  z-index: 20;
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
  height: calc(var(--vh, 1vh) * 100);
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
  height: calc(var(--vh, 1vh) * 100);
  display: flex;
  justify-content: center;
  align-items: center;
  background: #000000;
  z-index: 2;

  .swiper {
    width: 100vw;
    height: 100vh;
    height: calc(var(--vh, 1vh) * 100);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .desktopImage {
    display: block;
  }
  .mobileImage {
    display: none;
  }

  @media ${breakPoints.lgDown} {
    .desktopImage {
      display: none;
    }
    .mobileImage {
      display: block;
    }
  }
`;

export const videoBackground = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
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
  height: calc(var(--vh, 1vh) * 100);
  background: rgba(0, 0, 0, 0.35);
  z-index: -1;
`;

export const slogan = css`
  position: absolute;
  left: 0;
  bottom: 10vw;
  z-index: 3;

  @media ${breakPoints.lgDown} {
    bottom: 33.3vw;
  }

  span {
    font-size: max(3.2rem, 2.8vw);
    font-weight: 500;
    color: #ffffff;

    @media ${breakPoints.lgDown} {
      line-height: 145%;
      word-break: keep-all;
      font-size: min(max(1.6rem, 6vw), 3.2rem);
    }
  }
`;

export const chevron = css`
  position: absolute;
  bottom: 6rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;

  @media ${breakPoints.lgDown} {
    bottom: 4.4rem;
  }

  svg {
    width: min(max(3.2rem, 2.4vw), 6rem);
    aspect-ratio: 1 / 1;
    object-fit: cover;
    fill: ${palette.white};
    animation: ${chevronUpDown} 2s infinite;
    will-change: transform;
  }
`;

export const loader = css`
  width: 100vw;
  height: 100vh;
  background: ${palette.white};
`;
