import { css } from '@emotion/react';
import {
  desktopPaddingHorizontal,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: relative;
  padding: 14rem ${desktopPaddingHorizontal};
  display: flex;
  justify-content: space-between;
  background: url('/images/home/map/background.png') no-repeat center
    center/cover;
  z-index: 1;

  @media ${breakPoints.lgDown} {
    padding: 7.2rem ${mobilePaddingHorizontal} 3.2rem;
    flex-direction: column;
  }
`;

export const content = css`
  display: flex;
  flex-direction: column;
  color: #ffffff;

  @media ${breakPoints.lgDown} {
    align-items: center;
  }
`;

export const title = css`
  h1 {
    position: relative;
    display: inline-block;
    font-weight: 600;
    font-size: 2.5vw;

    &::before {
      content: '';
      position: absolute;
      left: 50%;
      top: 110%;
      width: 120%;
      transform: translateX(-50%);
      aspect-ratio: 1 / 0.074;
      background: url('/images/home/map/underbar.png') no-repeat center
        center/cover;
    }
  }

  @media ${breakPoints.lgDown} {
    h1 {
      font-size: 7vw;

      &::before {
        top: 120%;
        width: 130%;
      }
    }
  }
`;

export const desc = css`
  margin-top: 5vw;
  display: flex;
  flex-direction: column;

  p {
    line-height: 160%;
    word-break: keep-all;
    font-size: 1.12vw;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 15vw;
    align-items: center;

    p {
      text-align: center;
      font-size: 4.2vw;
    }
  }
`;

export const address = css`
  margin-top: 3.6vw;
  display: flex;
  flex-direction: column;

  h2 {
    margin-bottom: 0.6vw;
    font-weight: 600;
    font-size: 1.12vw;
  }

  p {
    line-height: 160%;
    word-break: keep-all;
    font-size: 1.12vw;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 10vw;
    align-items: center;

    h2 {
      margin-bottom: 2vw;
      font-size: 4.2vw;
    }

    p {
      text-align: center;
      font-size: 4.2vw;
    }
  }
`;

export const map = css`
  position: absolute;
  top: 50%;
  right: ${desktopPaddingHorizontal};
  height: 90%;
  transform: translateY(-50%);
  aspect-ratio: 1 / 1.5573248408;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media ${breakPoints.lgDown} {
    position: relative;
    top: unset;
    right: unset;
    transform: unset;
    margin: 3.2rem auto 0;
    height: 100%;
    width: 80%;
  }
`;
