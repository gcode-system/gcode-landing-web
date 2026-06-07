import { grid, largePaddingGrid, paddingGrid } from './styles';

export function Grid({
  template,
  children,
  isWithPaddingHorizontal = true,
  useLargePadding = false,
}: {
  template: string;
  children: React.ReactNode;
  isWithPaddingHorizontal?: boolean;
  useLargePadding?: boolean;
}) {
  return (
    <div
      css={[
        grid,
        isWithPaddingHorizontal
          ? useLargePadding
            ? largePaddingGrid
            : paddingGrid
          : '',
      ]}
      style={{
        gridTemplateColumns: template,
      }}
    >
      {children}
    </div>
  );
}