import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  margin-top: 8rem;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-end;

  ul {
    display: flex;
    gap: 0.8rem;
  }

  li {
    font-weight: 300;
    font-size: max(1.5rem, 0.8vw);

    cursor: pointer;

    &.disabled {
      opacity: 0.2;
      cursor: default;
    }

    &.active {
      font-weight: 600;

      color: #2d5af0;
    }
  }

  a {
    display: flex;
    padding: 0.6rem;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 4rem;
  }
`;
