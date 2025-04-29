import { css } from '@emotion/react';
import { translateXByMobileNavsWidth } from '@presentation/assets/styles/keyframes';
import { palette } from '@presentation/assets/styles/palette';
import { breakPoints } from '@presentation/assets/styles/responsive';
import {
  desktopPaddingHorizontal,
  mobileNavsAnimationDuration,
  mobileNavsAnimationFillMode,
  mobileNavsAnimationTimingFunction,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';

const footerDesktopMargin = '8rem';
const footerMobileMargin = '4.8rem';

export const container = css`
  position: relative;
  /* margin-top: ${footerDesktopMargin}; */
  padding: ${footerDesktopMargin} ${desktopPaddingHorizontal} 12rem;
  width: 100vw;
  display: flex;
  flex-direction: column;
  background: #484848;
  color: #ffffff;
  animation-duration: ${mobileNavsAnimationDuration};
  animation-timing-function: ${mobileNavsAnimationTimingFunction};
  animation-fill-mode: ${mobileNavsAnimationFillMode};

  @media ${breakPoints.lgDown} {
    /* margin-top: ${footerMobileMargin}; */
    padding: ${footerMobileMargin} ${mobilePaddingHorizontal} 11.2rem;
  }
`;

export const hiddenContainer = css`
  animation-name: ${translateXByMobileNavsWidth};
`;

export const company = css`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
`;

export const logo = css`
  position: relative;
  width: max(12.8rem, 9.2vw);

  img {
    width: 100%;
    aspect-ratio: 1 / 0.3962264151;
    object-fit: cover;
    mix-blend-mode: luminosity;
    filter: brightness(3);
  }
`;

export const tel = css`
  a {
    font-weight: 600;
    font-size: max(2.6rem, 2vw);
  }
`;

export const info = css`
  margin-top: 3.2rem;
  margin-bottom: 1.2rem;
  display: flex;

  li {
    display: flex;
    align-items: center;
    gap: 0.6rem;

    &:not(:first-of-type) {
      margin-left: 1rem;
      padding-left: 1rem;
      border-left: 0.1rem solid ${palette.white};
    }
  }

  span {
    font-size: max(1.6rem, 1vw);
    line-height: 1.6;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 2.8rem;
    margin-bottom: 3.2rem;

    flex-direction: column;
    gap: 0.4rem;

    li {
      &:not(:first-of-type) {
        margin-left: 0;
        padding-left: 0;
        border-left: unset;
      }
    }
  }
`;

export const address = css`
  margin-top: 4.8rem;
  display: flex;
  gap: 0.6rem;

  ul {
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
  }

  span {
    font-size: max(1.6rem, 1vw);
    word-break: keep-all;
    line-height: 1.6;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 4rem;

    > span {
      flex-shrink: 0;
    }

    ul {
      gap: 0.4rem;
    }
  }
`;

export const link = css`
  margin-top: 2.4rem;
  padding: 2rem 0;
  display: flex;
  align-items: center;
  gap: 2.4rem;
  border-top: 0.1rem solid rgba(255, 255, 255, 0.5);
  border-bottom: 0.1rem solid rgba(255, 255, 255, 0.5);

  span {
    font-size: max(1.4rem, 0.65vw);

    opacity: 0.5;
    transition: opacity 0.15s ease;

    &:hover {
      opacity: 1;
    }
  }

  @media ${breakPoints.lgDown} {
    margin-top: 0.4rem;
    padding: 1.8rem 0;
  }
`;

export const copyright = css`
  margin-top: 3.2rem;
  font-size: max(1.3rem, 0.6vw);
  opacity: 0.5;
`;
