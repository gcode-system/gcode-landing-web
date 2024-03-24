import { css } from '@emotion/css';

export const container = (
  width?: string,
  height?: string,
  aspectRatio?: string
) => css`
  position: relative;
  width: ${width};
  height: ${height};
  aspect-ratio: ${aspectRatio};
`;
