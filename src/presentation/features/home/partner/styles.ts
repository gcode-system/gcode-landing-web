import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { mobilePaddingHorizontal } from '@presentation/assets/styles/variables';

export const container = css`
  position: relative;
  padding: 14.6rem 0 10.8rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rem;

  @media ${breakPoints.lgDown} {
    padding: 7.2rem 0 6.8rem;
    gap: 4rem;
  }
`;

export const headingGroup = css`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6.8rem;

  @media ${breakPoints.lgDown} {
    gap: 4.2rem;
  }
`;

export const headline = css`
  padding: 0 2rem;
  text-align: center;
  white-space: break-spaces;
  word-break: keep-all;
  line-height: 1.35;
  font-weight: 700;
  font-size: max(3.2rem, 3.2vw);

  @media ${breakPoints.lgDown} {
    padding: 0 ${mobilePaddingHorizontal};
    font-size: min(7.4vw, 2.6rem);
  }
`;

export const desktopHeadline = css`
  display: block;

  @media ${breakPoints.lgDown} {
    display: none;
  }
`;

export const mobileHeadline = css`
  display: none;

  @media ${breakPoints.lgDown} {
    display: block;
  }
`;

export const headlineBrand = css`
  color: #bd2323;

  &.inMainPage {
    position: relative;
    top: -0.7rem;
  }

  @media ${breakPoints.lgDown} {
    &.inMainPage {
      top: -0.3rem;
    }
  }
`;

export const title = css`
  padding: 0 2rem;
  text-align: center;
  white-space: break-spaces;
  word-break: keep-all;
  line-height: 1.5;
  font-weight: 600;
  font-size: max(2.2rem, 2.2vw);

  @media ${breakPoints.lgDown} {
    padding: 0 ${mobilePaddingHorizontal};
  }
`;

export const brand = css`
  position: relative;
  top: -0.6rem;
  color: #bd2323 !important;

  @media ${breakPoints.lgDown} {
    top: -0.24rem;
  }
`;

export const desktopOnlySpace = css`
  @media ${breakPoints.lgDown} {
    display: none;
  }
`;

export const mobileOnlyBreak = css`
  display: none;

  @media ${breakPoints.lgDown} {
    display: block;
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
