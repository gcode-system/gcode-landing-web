import styled from '@emotion/styled';
import {
  desktopHeaderHeight,
  mobileHeaderHeight,
  mobileNavsAnimationDuration,
  mobileNavsAnimationFillMode,
  mobileNavsAnimationTimingFunction,
} from '@presentation/assets/styles/variables';
import { translateXByMobileNavsWidth } from '@presentation/assets/styles/keyframes';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const Container = styled.div`
  width: 100vw;
  padding-top: ${desktopHeaderHeight};
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @media ${breakPoints.lgDown} {
    padding-top: ${mobileHeaderHeight};
  }
`;

export const Main = styled.main<{ $isTranslateXByMobileNavsWidth: boolean }>`
  position: relative;
  width: 100vw;
  animation-name: ${(props) =>
    props.$isTranslateXByMobileNavsWidth && translateXByMobileNavsWidth};
  animation-duration: ${mobileNavsAnimationDuration};
  animation-timing-function: ${mobileNavsAnimationTimingFunction};
  animation-fill-mode: ${mobileNavsAnimationFillMode};
`;
