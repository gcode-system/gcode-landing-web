import { css } from '@emotion/react';
import { GridProps } from './types';
import { grid, paddingGrid } from './styles';

export function Grid(props: GridProps): React.ReactNode {
  const { children, template, isWithPaddingHorizontal = true } = props;

  return (
    <div
      css={css`
        ${grid};
        ${isWithPaddingHorizontal && paddingGrid};
      `}
      style={{ gridTemplateColumns: template }}
    >
      {children}
    </div>
  );
}
