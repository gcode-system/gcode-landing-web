import { css } from '@emotion/react';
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
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 0.4rem;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(0.1rem);
    border: 0.1rem solid #eeeeee;
  }

  @media ${breakPoints.lgDown} {
    right: ${mobilePaddingHorizontal};
    bottom: 4.4rem;

    button {
      gap: 0.7rem;
    }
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

export const emoji = css`
  font-size: max(1.8rem, 1.5vw);
  text-shadow: 0.1rem 0.1rem 0.2rem rgba(0, 0, 0, 0.2);
`;

export const title = css`
  font-size: max(1.05rem, 0.1vw);
`;
