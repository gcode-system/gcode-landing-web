import { css } from '@emotion/react';
import { palette } from '@presentation/assets/styles/palette';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: relative;
  z-index: 1;
`;

export const slide = css``;

export const title = css`
  margin-top: 2.8rem;
  padding: 0 0.4rem;

  h1 {
    line-height: 1.5;
    font-weight: 500;
    font-size: max(2rem, 1.15vw);
  }

  p {
    margin-top: 1.6rem;
    padding-left: 1.4rem;
    border-left: 0.3rem solid ${palette.black};
    font-size: max(1.7rem, 0.9vw);
    line-height: 1.5;
    word-break: keep-all;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 1.6rem;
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
    font-size: max(1.8rem, 0.9vw);
  }

  span {
    display: inline-block;
    margin-top: 1rem;
    font-size: max(1.6rem, 0.75vw);
    line-height: 1.6;
    word-break: keep-all;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 1.6rem;
    padding: 3rem 2.8rem;
    gap: 3.2rem;
  }
`;
