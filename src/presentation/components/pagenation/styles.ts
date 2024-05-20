import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { commonPadding } from '@presentation/assets/styles/variables';

export const container = css`
  margin-top: ${commonPadding};
  width: 100%;
  height: 4.8rem;
  display: flex;
  justify-content: center;
  align-items: center;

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
