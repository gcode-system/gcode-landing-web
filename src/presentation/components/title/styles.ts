import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  margin-bottom: 3.6vw;
  display: flex;
  flex-direction: column;
  gap: 2.6rem;

  @media ${breakPoints.lgDown} {
    margin-bottom: 6vw;
    gap: 1.6rem;
  }
`;

export const breadcrumb = css`
  position: relative;
  display: flex;
  align-items: center;

  span {
    display: inline-block;
    font-size: max(1.6rem, 1.33vw);
  }
`;

export const title = css`
  display: flex;
  flex-direction: column;

  > div {
    position: relative;
    overflow: hidden;
  }

  span {
    display: inline-block;
    word-break: keep-all;
    font-weight: 500;
    line-height: 1.4;
    font-size: 3vw;
  }

  @media ${breakPoints.lgDown} {
    span {
      font-size: 5.25vw;
    }
  }
`;
