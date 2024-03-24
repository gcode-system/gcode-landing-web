import { css } from '@emotion/css';
import { desktopInnerMaxWidth } from '@presentation/assets/styles/variables';

export const container = (
  useMaxWidth?: boolean,
  useHorizontalCenterAlignment?: boolean,
  usePaddingHorizontal?: boolean
) => css`
  max-width: ${useMaxWidth ? desktopInnerMaxWidth : 'none'};
  margin: ${useHorizontalCenterAlignment ? '0 auto' : '0'};
  padding: ${usePaddingHorizontal ? '0 2rem' : '0'};
  width: 100%;
`;
