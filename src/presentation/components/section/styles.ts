import styled from '@emotion/styled';
import { desktopMaxWidth } from '@presentation/assets/styles/variables';

export const Container = styled.section<{
  $useMaxWidth?: boolean;
  $useHorizontalCenterAlignment?: boolean;
  $usePaddingHorizontal?: boolean;
}>`
  max-width: ${(props) => props.$useMaxWidth && desktopMaxWidth};
  margin: ${(props) => props.$useHorizontalCenterAlignment && `0 auto`};
  padding: ${(props) => props.$usePaddingHorizontal && `0 2rem`};
  width: 100%;
`;
