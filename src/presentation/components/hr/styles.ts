import { css } from '@emotion/react';
import { palette } from '@presentation/assets/styles/palette';

const spacing = '1.6rem 0';

export const container = css`
  margin: ${spacing};
  padding: ${spacing};
`;

export const line = css`
  width: 100%;
  height: 0.1rem;
  background: ${palette.black};
  opacity: 0.2;
`;
