import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';
import {
  desktopPaddingHorizontal,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';

export const container = css`
  padding: 0 ${desktopPaddingHorizontal};

  @media ${breakPoints.lgDown} {
    padding: 0 ${mobilePaddingHorizontal};
  }
`;
