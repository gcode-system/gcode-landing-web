import Link from 'next/link';
import styled from '@emotion/styled';
import {
  commonBorderRadius,
  commonPaddingHorizontal,
} from '@presentation/assets/styles/variables';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { palette } from '@presentation/assets/styles/palette';

export const Container = styled.ul`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  white-space: nowrap;

  @media ${breakPoints.lgDown} {
    display: none;
  }
`;

export const MainItemChevron = styled.svg`
  width: 1.3rem;
  aspect-ratio: 1 / 1;
  fill: none;
  transition: transform 0.2s ease;
  will-change: transform;

  path {
    fill-rule: evenodd;
    clip-rule: evenodd;
    fill: ${palette.black};
  }
`;

export const MainItemLink = styled(Link)`
  padding: 0 ${commonPaddingHorizontal};
  height: 100%;
  display: flex;
  align-items: center;
  gap: 0.8rem;

  &:hover {
    ${MainItemChevron} {
      transform: scaleY(-1);
    }
  }
`;

export const MainItemTitle = styled.h1``;

export const Sub = styled.div`
  margin-top: -0.6rem;
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);

  display: none;
`;

export const SubItems = styled.ul`
  position: relative;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  border: 0.1rem solid ${palette.gray};
  border-radius: ${commonBorderRadius};
  background: ${palette.white};
  box-shadow: 0 0.2rem 0.4rem rgba(0, 0, 0, 0.025);

  &::before {
    content: '';
    position: absolute;
    top: -0.05rem;
    left: 50%;
    transform: translate(-50%, -50%) rotate(45deg);
    width: 1rem;
    aspect-ratio: 1 / 1;
    border-top-left-radius: 0.2rem;
    border-top: 0.1rem solid ${palette.gray};
    border-left: 0.1rem solid ${palette.gray};
    background: ${palette.white};
  }
`;

export const SubItem = styled.li``;

export const SubItemLink = styled(Link)`
  padding: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  border-radius: ${commonBorderRadius};

  &:hover {
    background: ${palette.gray};
  }
`;

export const SubItemTitle = styled.h1``;

export const SubItemDesc = styled.p``;

export const Content = styled.li`
  position: relative;
  height: 100%;

  &:hover {
    ${Sub} {
      display: block;
    }
  }
`;
