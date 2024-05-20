import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  width: 100vw;
  height: 100vh;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1.2vw;
  background: #f1f2f6;

  span {
    font-size: min(max(3rem, 12vw), 10rem);
  }

  p {
    white-space: pre;
    line-height: 160%;
    text-align: center;
    font-weight: 500;
    font-size: min(max(1.6rem, 5vw), 4rem);
  }

  @media ${breakPoints.lgDown} {
    gap: 5.2vw;
  }
`;
