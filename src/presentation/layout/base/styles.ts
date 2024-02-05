import styled from '@emotion/styled';
import {
  desktopHeaderHeight,
  mobileHeaderHeight,
  mobileNavsAnimationDuration,
  mobileNavsAnimationFillMode,
  mobileNavsAnimationTimingFunction,
} from '@presentation/assets/styles/variables';
import { paddingLeftExpand } from '@presentation/assets/styles/keyframes';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const Container = styled.div`
  position: relative;
  padding-top: ${desktopHeaderHeight};
  width: 100vw;
  display: flex;
  overflow: hidden;

  @media ${breakPoints.lgDown} {
    padding-top: ${mobileHeaderHeight};
  }
`;

export const Content = styled.div<{ $isDisabledScroll: boolean }>`
  display: flex;
  flex-direction: column;
`;

export const Main = styled.main<{ $isHamburgerOpen: boolean }>`
  animation-name: ${(props) => props.$isHamburgerOpen && paddingLeftExpand};
  animation-duration: ${mobileNavsAnimationDuration};
  animation-timing-function: ${mobileNavsAnimationTimingFunction};
  animation-fill-mode: ${mobileNavsAnimationFillMode};
`;
