import styled from '@emotion/styled';
import {
  mobileNavsAnimationDuration,
  mobileNavsAnimationFillMode,
  mobileNavsAnimationTimingFunction,
} from '@presentation/assets/styles/variables';
import { translateXByMobileNavsWidth } from '@presentation/assets/styles/keyframes';

export const Container = styled.footer<{
  $isTranslateXByMobileNavsWidth: boolean;
}>`
  position: relative;
  width: 100vw;
  animation-name: ${(props) =>
    props.$isTranslateXByMobileNavsWidth && translateXByMobileNavsWidth};
  animation-duration: ${mobileNavsAnimationDuration};
  animation-timing-function: ${mobileNavsAnimationTimingFunction};
  animation-fill-mode: ${mobileNavsAnimationFillMode};
`;
