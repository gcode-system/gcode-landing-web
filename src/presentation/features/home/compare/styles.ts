import { css } from '@emotion/css';
import { palette } from '@presentation/assets/styles/palette';

export const container = css`
  position: relative;
  z-index: 1;
`;

export const slide = css``;

export const title = css`
  margin-top: 2.8rem;
  padding: 0 0.4rem;

  h1 {
    font-weight: 500;
    font-size: 2.6rem;
  }

  p {
    margin-top: 1.6rem;
    padding-left: 1.4rem;
    border-left: 0.3rem solid ${palette.black};
    font-size: 2rem;
    line-height: 1.5;
  }
`;

export const detail = css`
  margin-top: 2.4rem;
  padding: 3.6rem;
  display: flex;
  flex-direction: column;
  gap: 4rem;
  background: #f7f7f7;
  border-radius: 0.5rem;

  h2 {
    font-weight: 500;
    font-size: 2rem;
  }

  span {
    display: inline-block;
    margin-top: 1.2rem;
    font-size: 1.8rem;
    line-height: 1.6;
  }
`;
