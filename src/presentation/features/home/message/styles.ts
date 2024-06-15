import { css, keyframes } from '@emotion/react';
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
`;

export const message = css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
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
    font-weight: 300;
    font-size: 3vw;

    color: #ffffff;

    @media ${breakPoints.lgDown} {
      padding-bottom: 0.8rem;
      font-size: 5.33vw;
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

export const title = css`
  position: absolute;
  left: 120px;
  top: 20%;
  overflow: hidden;

  p {
    position: relative;
    padding-bottom: 1rem;
    line-height: 150%;
    white-space: break-spaces;
    font-weight: 500;
    font-size: 3vw;
    color: #ffffff;

    &::before {
      content: '';
      position: absolute;
      bottom: 0px;
      left: 0px;
      width: 100%;
      height: 0.4rem;
      background: rgb(255, 255, 255);
    }
  }

  @media ${breakPoints.lgDown} {
    right: unset;
    bottom: unset;
    left: 20px;
    top: 20vh;
    width: calc(100vw - 40px);

    p {
      padding-bottom: 0.72rem;
      display: inline-block;
      font-size: 5.33vw;

      &::before {
        height: 0.2rem;
      }
    }
  }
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
    top: 27vh;
    width: calc(100vw - 40px);
  }

  p {
    font-size: max(2rem, 1.4vw);
    line-height: 1.7;
    word-break: keep-all;
    color: #ffffff;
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
  height: calc(var(--vh, 1vh) * 100);
  text-align: center;
  overflow: hidden;

  img {
    height: 100vh;
    height: calc(var(--vh, 1vh) * 100);
    object-fit: cover;
  }
`;

export const blend = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  height: calc(var(--vh, 1vh) * 100);
  background: rgba(0, 0, 0, 0.3);
`;
