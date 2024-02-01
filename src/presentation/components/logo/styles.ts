import styled from '@emotion/styled';

export const Container = styled.div<{
  $width?: string;
  $height?: string;
  $aspectRatio: string;
}>`
  position: relative;
  width: ${(props) => props.$width};
  height: ${(props) => props.$height};
  aspect-ratio: ${(props) => props.$aspectRatio};
`;
