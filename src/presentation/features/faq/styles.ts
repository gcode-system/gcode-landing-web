import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css``;

export const items = css`
  margin-top: 1.8vw;

  display: flex;
  flex-direction: column;
  border: 0.1rem solid #eeeeee;
  border-radius: 0.5rem;
  overflow: hidden;

  @media ${breakPoints.lgDown} {
    margin-top: 4vw;
  }
`;

export const withoutBorderItems = css`
  border-color: transparent;
`;

export const item = css`
  position: relative;
  border: 0.2rem solid transparent;
  border-radius: 0.5rem;
  transition: all 0.15s ease;
  overflow: hidden;

  &:nth-of-type(even) {
    background: #f5f5f5;
  }

  &:not(:last-child) {
    p {
      border-bottom: 0.1rem solid #eeeeee;
    }
  }

  summary {
    position: relative;
    list-style: none;
    outline: unset;
    padding: 2.4rem 2.8rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;

    h1 {
      font-weight: 500;
      line-height: 160%;
      font-size: max(1.7rem, 1.2vw);
    }

    svg {
      position: relative;
      width: max(2.4rem, 1vw);
      aspect-ratio: 1 / 1;
      fill: none;
      transition: all 0.15s ease;
    }

    path {
      fill-rule: evenodd;
      clip-rule: evenodd;
      fill: #000000;
    }
  }

  p {
    padding: 2rem 2.4rem;
    background: #ffffff;
    line-height: 160%;
    font-size: max(1.6rem, 1.15vw);
  }

  &[open] {
    background: #2d5af0;
    border-color: #2d5af0;

    summary {
      font-weight: 600;
      color: #ffffff;
    }

    svg {
      transform: scaleY(-1);
    }

    path {
      fill: #ffffff;
    }

    p {
      font-weight: 500;
    }
  }

  &[open]:first-of-type:not(:last-of-type) {
    margin-bottom: 2rem;
  }

  &[open]:last-of-type:not(:first-of-type) {
    margin-top: 2rem;
  }

  &[open]:not(:first-of-type):not(:last-of-type) {
    margin: 2rem 0;
  }

  @media ${breakPoints.lgDown} {
    &[open]:first-of-type:not(:last-of-type) {
      margin-bottom: 1rem;
    }

    &[open]:last-of-type:not(:first-of-type) {
      margin-top: 1rem;
    }

    &[open]:not(:first-of-type):not(:last-of-type) {
      margin: 1rem 0;
    }

    summary {
      padding: 1.6rem 1.8rem;
    }

    p {
      padding: 1.6rem 1.8rem;
    }
  }
`;
