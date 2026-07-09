import { css } from '@emotion/react';
import { translateXByMobileNavsWidth } from '@presentation/assets/styles/keyframes';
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
  align-items: flex-start;

  @media ${breakPoints.lgDown} {
    align-items: flex-end;
  }
`;

export const logo = css`
  position: relative;
  width: max(15.2rem, 11.2vw);

  img {
    width: 100%;
    aspect-ratio: 360 / 131;
    object-fit: cover;
    filter: brightness(100);
  }
`;

export const tel = css`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;

  a {
    display: flex;
    align-items: center;
    gap: 1.2rem;
    font-weight: 600;
    font-size: max(1.6rem, 1.4vw);
  }

  @media ${breakPoints.lgDown} {
    gap: 1.4rem;

    /* 
    display: grid;
    grid-template-columns: 1fr 1fr;
     */

    /*
    */

    a {
      gap: 0.6rem;
    }
  }
`;

export const info = css`
  margin-top: 3.2rem;
  margin-bottom: 1.2rem;
  display: flex;

  li {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.6rem;

    &:not(:first-of-type) {
      margin-left: 1rem;
      padding-left: 1rem;

      &:before {
        content: '';
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 0.2rem;
        height: 66.6%;
        background: #ffffff;
      }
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

        &:before {
          content: unset;
        }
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

  &.tiny {
    margin-top: 3.2rem;
  }

  &.center {
    ul {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 0.8rem;
    }

    li {
      display: flex;
      align-items: center;

      &:not(:last-of-type)::after {
        content: '|';
        margin-left: 0.8rem;
      }
    }
  }

  @media ${breakPoints.lgDown} {
    margin-top: 4rem;

    > span {
      flex-shrink: 0;
    }

    ul {
      gap: 0.4rem;
    }

    &.center {
      align-items: flex-start;

      ul {
        flex-direction: column;
        gap: 0.4rem;
      }

      li {
        &:not(:last-of-type)::after {
          content: unset;
        }
      }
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
