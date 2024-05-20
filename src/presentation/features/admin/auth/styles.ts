import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export const logo = css`
  img {
    position: relative;
    left: -10%;
    width: 19.2rem;
  }

  @media ${breakPoints.lgDown} {
    img {
      width: 45vw;
    }
  }
`;

export const form = css`
  max-width: 38rem;
  width: 100%;
  padding: 2.8rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  input,
  button {
    padding: 1.4rem 2rem;
    border-radius: 0.4rem;
    font-size: 1.5rem;
  }

  input {
    background: #f5f5f5;
  }

  button {
    font-weight: 500;
    background: #2d5af0;
    color: #ffffff;

    &:disabled {
      background: #eeeeee;
      cursor: not-allowed;
    }
  }

  @media ${breakPoints.lgDown} {
    max-width: unset;
  }
`;
