import styled from '@emotion/styled';
import {
  desktopHeaderHeight,
  mobileHeaderHeight,
} from '@presentation/assets/styles/variables';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { palette } from '@presentation/assets/styles/palette';

export const Container = styled.header<{ $isHidden: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  background: hsla(0, 0%, 100%, 0.9);
  transform: ${(props) => props.$isHidden && 'translateY(-100%);'};
  transition: transform 0.2s ease;
  will-change: transform;
  z-index: 10;

  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 0.1rem;
    background-color: ${palette.gray};
  }
`;

export const Content = styled.div`
  position: relative;
  height: ${desktopHeaderHeight};
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media ${breakPoints.lgDown} {
    height: ${mobileHeaderHeight};
  }
`;

export const Hamburger = styled.div`
  -webkit-tap-highlight-color: transparent !important;
  position: relative;
  right: -0.8rem;
  display: none;

  @media ${breakPoints.lgDown} {
    display: block;
  }
`;
