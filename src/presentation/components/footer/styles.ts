import { css } from '@emotion/css';
import { translateXByMobileNavsWidth } from '@presentation/assets/styles/keyframes';
import { palette } from '@presentation/assets/styles/palette';
import {
  desktopPaddingHorizontal,
  mobileNavsAnimationDuration,
  mobileNavsAnimationFillMode,
  mobileNavsAnimationTimingFunction,
} from '@presentation/assets/styles/variables';

const footerMargin = '5.2rem';

export const container = css`
  position: relative;
  margin-top: ${footerMargin};
  padding: ${footerMargin} ${desktopPaddingHorizontal} 12rem;
  width: 100vw;
  display: flex;
  flex-direction: column;
  background: #484848;
  color: #ffffff;
  animation-duration: ${mobileNavsAnimationDuration};
  animation-timing-function: ${mobileNavsAnimationTimingFunction};
  animation-fill-mode: ${mobileNavsAnimationFillMode};
`;

export const hiddenContainer = css`
  animation-name: ${translateXByMobileNavsWidth};
`;

export const logo = css`
  position: relative;
  width: 14rem;
  aspect-ratio: 1 / 0.3962264151;

  img {
    mix-blend-mode: luminosity;
    filter: brightness(3);
  }
`;

export const tel = css`
  margin-top: 2.8rem;

  a {
    font-weight: 600;
    font-size: 2.8rem;
  }
`;

export const info = css`
  margin-top: 3.2rem;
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
    font-size: 1.6rem;
  }
`;

export const address = css`
  margin-top: 2.4rem;
  display: flex;
  gap: 0.6rem;

  ul {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
  }

  span {
    font-size: 1.6rem;
  }
`;

export const link = css`
  margin-top: 4.8rem;
  padding: 2rem 0;
  display: flex;
  align-items: center;
  gap: 2.4rem;
  border-top: 0.1rem solid rgba(255, 255, 255, 0.5);
  border-bottom: 0.1rem solid rgba(255, 255, 255, 0.5);

  span {
    font-size: 1.6rem;
    opacity: 0.5;
    transition: opacity 0.15s ease;

    &:hover {
      opacity: 1;
    }
  }
`;

export const copyright = css`
  margin-top: 3.2rem;
  font-size: 1.4rem;
  opacity: 0.5;
`;
