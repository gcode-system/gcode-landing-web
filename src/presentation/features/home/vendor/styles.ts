import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';
import {
  desktopPaddingHorizontal,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';

export const container = css`
  position: relative;
  padding: 1.8rem 0 12.6rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rem;

  @media ${breakPoints.lgDown} {
    padding: 0.4rem 0 7.2rem;
    gap: 4rem;
  }
`;

export const title = css`
  padding: 0 ${desktopPaddingHorizontal};
  padding: 0 2rem;
  text-align: center;
  white-space: break-spaces;
  word-break: keep-all;
  line-height: 1.5;
  font-weight: 600;
  font-size: max(2.2rem, 2.2vw);

  span {
    position: relative;
    top: -0.42rem;
    color: #bd2323 !important;
  }

  @media ${breakPoints.lgDown} {
    padding: 0 ${mobilePaddingHorizontal};

    span {
      top: -0.2rem;
    }
  }
`;

export const items = css`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  background: #ffffff;
  z-index: 1;
`;

export const marqueeItem = css`
  position: relative;
  margin: 0 0.4rem;
  width: 10vw;
  aspect-ratio: 16 / 9;
  display: flex;

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    object-fit: cover;
  }

  @media ${breakPoints.lgDown} {
    width: 25vw;
  }
`;
