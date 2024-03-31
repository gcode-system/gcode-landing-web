import { css } from '@emotion/css';
import { breakPoints } from '@presentation/assets/styles/responsive';
import {
  desktopPaddingHorizontal,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';

export const container = css`
  position: fixed;
  right: ${desktopPaddingHorizontal};
  bottom: 6rem;
  width: 8rem;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  background: #ffffff;
  z-index: 10;

  @media ${breakPoints.lgDown} {
    right: ${mobilePaddingHorizontal};
    bottom: 4.4rem;
    width: 6rem;
  }
`;
