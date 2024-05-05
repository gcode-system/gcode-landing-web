import { css } from '@emotion/css';
import { breakPoints } from '@presentation/assets/styles/responsive';
import {
  commonFloatingMenuSize,
  desktopPaddingHorizontal,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';

export const container = css`
  position: fixed;
  right: ${desktopPaddingHorizontal};
  bottom: 6rem;
  display: flex;
  flex-direction: column-reverse;
  gap: 1.2rem;
  z-index: 10;

  button {
    width: ${commonFloatingMenuSize};
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(0.1rem);
    border: 0.1rem solid #eeeeee;
  }

  @media ${breakPoints.lgDown} {
    right: ${mobilePaddingHorizontal};
    bottom: 4.4rem;
  }
`;

export const open = css`
  position: absolute;
  right: 0;
  bottom: 0;
`;

export const symbol = css`
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;
