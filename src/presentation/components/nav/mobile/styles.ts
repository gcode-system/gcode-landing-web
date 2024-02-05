import Link from 'next/link';
import styled from '@emotion/styled';
import {
  mobileHeaderHeight,
  mobileNavsAnimationDuration,
  mobileNavsAnimationFillMode,
  mobileNavsAnimationTimingFunction,
  mobileNavsWidth,
} from '@presentation/assets/styles/variables';
import {
  backgroundFadeIn,
  widthExpand,
} from '@presentation/assets/styles/keyframes';
import { palette } from '@presentation/assets/styles/palette';

export const Container = styled.ul`
  position: fixed;
  max-width: ${mobileNavsWidth};
  height: calc(100vh - ${mobileHeaderHeight});
  padding: 4.8rem 2rem 7.6rem;
  border-right: 0.1rem solid ${palette.gray};
  background: ${palette.white};
  overflow-x: hidden;
  overflow-y: scroll;
  animation-name: ${widthExpand};
  animation-duration: ${mobileNavsAnimationDuration};
  animation-timing-function: ${mobileNavsAnimationTimingFunction};
  animation-fill-mode: ${mobileNavsAnimationFillMode};
  z-index: 2;
`;

export const Content = styled.li`
  display: flex;
  flex-direction: column;
  white-space: nowrap;
`;

export const MainItemLink = styled(Link)``;

export const MainItemTitle = styled.h1``;

export const Sub = styled.div`
  padding-left: 2rem;
`;

export const SubItems = styled.ul`
  display: flex;
  flex-direction: column;
`;

export const SubItem = styled.li``;

export const SubItemLink = styled(Link)``;

export const SubItemTitle = styled.h1``;

export const Background = styled.span`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  animation: ${backgroundFadeIn} 0.25s ease forwards;
  z-index: 1;
`;
