import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: relative;
  margin-bottom: 2.6rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;

  svg {
    position: relative;
    top: -0.04rem;
    width: 2.4rem;
    aspect-ratio: 1 / 1;
    fill: none;
  }

  path {
    fill-rule: evenodd;
    clip-rule: evenodd;
    fill: #000000;
  }

  span {
    display: inline-block;
    font-size: max(1.6rem, 1.33vw);
  }

  @media ${breakPoints.lgDown} {
    margin-bottom: 1.4rem;
    gap: 0.4rem;

    svg {
      top: 0;
      width: 2rem;
    }
  }
`;
