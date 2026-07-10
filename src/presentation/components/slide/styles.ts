import { css } from '@emotion/react';
import {
  desktopPaddingHorizontal,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  padding: 12.6rem ${desktopPaddingHorizontal} 1.2rem;
  background: #ffffff;

  .swiper {
    margin-top: 2.8rem;
    overflow: visible;
  }

  @media ${breakPoints.lgDown} {
    padding: 7.2rem ${mobilePaddingHorizontal} 0;

    .swiper {
      margin-top: 1.6rem;
    }
  }
`;

export const header = css`
  display: flex;
  justify-content: space-between;
  align-items: center;

  h1 {
    font-weight: 600;
    font-size: max(2.25rem, 1.85vw);

    span {
      position: relative;
      top: -0.25rem;
      color: #bd2323 !important;
    }
  }
`;

export const navigation = css`
  position: relative;
  top: -0.1rem;
  display: flex;
  gap: 0.8rem;

  button {
    width: max(3.6rem, 2vw);
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    border: 0.1rem solid #eeeeee;

    svg {
      width: 1.6rem;
      aspect-ratio: 1 / 1;
      fill: none;
    }

    path {
      stroke: #000000;
      stroke-width: 1.5;
    }

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;

      path {
        stroke: #999999;
      }
    }

    &:first-of-type {
      transform: scaleX(-1);
    }

    @media ${breakPoints.lgDown} {
      width: 3.6rem;
    }
  }
`;

export const prev = css`
  transform: scaleX(-1);
`;

export const more = css`
  align-self: flex-end;
  transition: all 0.15s ease;

  a {
    display: flex;
    align-items: center;
    gap: 0.2rem;
    transition: inherit;
  }

  p {
    white-space: nowrap;
    font-size: max(1.4rem, 0.75vw);
    color: #000000;
    transition: inherit;
  }

  svg {
    width: max(1.6rem, 0.85vw);
    aspect-ratio: 1 / 1;
    fill: none;
  }

  path {
    fill: #000000;
    transition: inherit;
  }

  &:hover {
    a {
      transform: scale(0.98);
    }

    p {
      color: #000000;
      font-weight: 500;
    }

    path {
      fill: #2d5af0;
    }
  }

  @media ${breakPoints.lgDown} {
  }
`;

export const listItems = css`
  margin-top: 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 4rem;
`;
