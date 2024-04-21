import { css, keyframes } from '@emotion/css';
import { breakPoints } from '@presentation/assets/styles/responsive';

const borderBottomExpand = keyframes`
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
`;

export const container = css`
  position: relative;
  background: #000000;
  z-index: 0;

  // temp
  /* opacity: 0.5; */
`;

export const message = css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3.6rem;

  @media ${breakPoints.lgDown} {
    gap: 1.2rem;
  }

  span {
    position: relative;
    padding-bottom: 1.2rem;
    white-space: break-spaces;
    font-size: 6.8rem;
    color: #ffffff;
    font-weight: 300;

    @media ${breakPoints.lgDown} {
      padding-bottom: 0.8rem;
      font-size: 2.4rem;
    }

    b {
      font-weight: 500;
    }
  }
`;

export const row = css`
  overflow: hidden;
`;

export const group = css`
  position: relative;
  display: flex;
  align-items: center;
`;

export const hiddenSpan = css`
  opacity: 0;
`;

export const messages = css`
  position: absolute;
  width: 100%;
  height: 100%;
`;

export const focusMessage = css`
  position: relative;
  opacity: 1;

  span {
    &::before {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      height: 0.4rem;
      background: #ffffff;
      animation: ${borderBottomExpand} 0.5s ease forwards;

      @media ${breakPoints.lgDown} {
        height: 0.2rem;
      }
    }
  }
`;

export const opacityMessage = css`
  opacity: 0.5;
`;

export const desc = css`
  position: absolute;
  right: 120px;
  bottom: 22%;
  overflow: hidden;

  @media ${breakPoints.lgDown} {
    right: unset;
    bottom: unset;
    left: 20px;
    top: 36vh;
  }

  p {
    font-size: 3.2rem;
    line-height: 1.45;
    word-break: keep-all;
    color: #ffffff;

    @media ${breakPoints.lgDown} {
      font-size: 2rem;
    }
  }
`;

export const images = css`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 18vh;
  padding-top: 200vh;
  z-index: -1;
`;

export const image = css`
  position: relative;
  height: 100vh;
  text-align: center;
  overflow: hidden;

  img {
    height: 100vh;
    object-fit: cover;
  }
`;

export const blend = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
`;
