import styled from '@emotion/styled';
import { headerHeight } from '@presentation/assets/styles/variables';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const Container = styled.header<{ $isHidden: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
  transform: ${(props) => props.$isHidden && 'translateY(-100%);'};
  transition: transform 0.2s ease;
  will-change: transform;

  @media ${breakPoints.lgDown} {
    display: none;
  }
`;

export const Content = styled.div`
  height: ${headerHeight};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
