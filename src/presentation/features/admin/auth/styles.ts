import { css } from '@emotion/react';

export const container = css`
  width: 100vw;
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const form = css`
  max-width: 36rem;
  width: 100%;
  padding: 2.8rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  input {
    background: #eeeeee;
  }
`;
