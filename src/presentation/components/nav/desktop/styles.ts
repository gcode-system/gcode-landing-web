import { css } from '@emotion/react';
import { desktopHeaderHeight } from '@presentation/assets/styles/variables';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  height: ${desktopHeaderHeight};
  display: flex;
  justify-content: center;
  align-items: center;
  white-space: nowrap;

  @media ${breakPoints.lgDown} {
    display: none;
  }

  &:hover > div > a {
    opacity: 0.4;
  }
`;

export const hoveredContainer = css``;

export const content = css`
  position: relative;
  height: 100%;

  &:hover > a {
    opacity: 1 !important;
  }
`;

export const mainItemLink = css`
  position: relative;
  padding: 0 3.6rem;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.8rem;

  h1 {
    font-size: min(max(1.6rem, 0.75vw), 2.2rem);
  }

  &:hover {
    &::before {
      content: '';
      position: absolute;
      left: 0;
      bottom: -0.2rem;
      width: 100%;
      height: 0.2rem;
      background: #2d5af0;
    }

    + div ul {
      background: rgba(0, 0, 0, 0.02);
    }

    h1 {
      font-weight: 700;
      color: #2d5af0;
    }
  }
`;

export const sub = css``;

export const subItems = css`
  position: relative;
  padding: 1.2em 0 1.6rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-left: 0.1rem solid rgba(0, 0, 0, 0.06);

  &:hover {
    background: rgba(0, 0, 0, 0.02);

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 0.2rem;
      background: #2d5af0;
    }
  }
`;

export const subItem = css`
  width: 100%;
  text-align: center;
`;

export const subItemLink = css`
  width: 100%;
  padding: 1.2rem 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;

  &:hover {
    font-weight: 700;
    color: #2d5af0;
  }
`;

export const subItemTitle = css`
  font-size: min(max(1.5rem, 0.7vw), 2.1rem);
`;
