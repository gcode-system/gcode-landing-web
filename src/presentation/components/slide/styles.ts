import { css } from '@emotion/css';
import {
  desktopPaddingHorizontal,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  padding: 18rem ${desktopPaddingHorizontal} 1.2rem;
  background: #ffffff;

  .swiper {
    margin-top: 2.2rem;
    overflow: visible;
  }

  @media ${breakPoints.lgDown} {
    padding: 8.8rem ${mobilePaddingHorizontal} 0;

    .swiper {
      margin-top: 1.4rem;
    }
  }
`;

export const header = css`
  display: flex;
  justify-content: space-between;
  align-items: center;

  h1 {
    font-weight: 600;
    font-size: 4rem;

    @media ${breakPoints.lgDown} {
      font-size: 2.4rem;
    }
  }
`;

export const navigation = css`
  display: flex;
  gap: 0.8rem;

  button {
    width: 4.2rem;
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
    font-size: 1.8rem;
    color: #000000;
    transition: inherit;
  }

  svg {
    width: 2.2rem;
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
    p {
      font-size: 1.5rem;
    }

    svg {
      width: 1.6rem;
    }
  }
`;
