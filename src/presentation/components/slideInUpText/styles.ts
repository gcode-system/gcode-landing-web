import { css } from '@emotion/css';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  position: relative;
  display: flex;
  overflow: hidden;

  @media ${breakPoints.lgDown} {
    flex-direction: column;
  }

  span {
    white-space: break-spaces;
  }
`;
