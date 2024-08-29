import { css, keyframes } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

const translateYAnimation = keyframes`
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
`;

export const container = css`
  position: relative;
  background: #ffffff;
  z-index: 1;
`;

const animationDealy = 0.3;

export const content = css`
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
  display: flex;
  background: #ffffff;
  overflow: hidden;

  a {
    transform: translateY(100%);
  }

  &.active a {
    animation: ${translateYAnimation} 0.3s ease forwards;
  }

  &.active a:nth-of-type(1) {
    animation-delay: ${animationDealy * 0}s;
  }
  &.active a:nth-of-type(2) {
    animation-delay: ${animationDealy * 1}s;
  }
  &.active a:nth-of-type(3) {
    animation-delay: ${animationDealy * 2}s;
  }
  &.active a:nth-of-type(4) {
    animation-delay: ${animationDealy * 3}s;
  }
  &.active a:nth-of-type(5) {
    animation-delay: ${animationDealy * 4}s;
  }
  &.active a:nth-of-type(6) {
    animation-delay: ${animationDealy * 5}s;
  }

  @media ${breakPoints.lgDown} {
    flex-direction: column;
    height: auto;
  }
`;

export const item = css`
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  transition: flex 0.12s cubic-bezier(0.23, 1, 0.32, 1);
  border: 0.1rem solid #ffffff;
  background: #f3f3f3;

  div {
    position: relative;
    padding: 6.8rem 4.8rem;
    color: #ffffff;
    z-index: 1;

    @media ${breakPoints.lgDown} {
      height: 24rem;
      padding: 3.4rem 5.1282vw;
      display: flex;
      align-items: flex-end;
    }
  }

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: brightness(0.7);
  }

  h1,
  span,
  ul,
  li {
    transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
  }

  h1,
  span {
    white-space: nowrap;
  }

  span {
    font-size: max(1.3rem, 0.66vw);
  }

  h1 {
    margin-top: 1.6rem;
    font-weight: 500;
    font-size: max(2.2rem, 1.3vw);

    @media ${breakPoints.lgDown} {
      margin-top: 1.2rem;
    }
  }

  ul {
    height: 0;

    font-size: max(1.4rem, 0.66vw);
    overflow: hidden;
  }

  li {
  }

  p {
    line-height: 1.1;
  }

  &:hover {
    flex: 0 1 75%;

    h1 {
      margin-top: 2.2rem;
      font-size: max(2.2rem, 1.8vw);
    }

    ul {
      margin-top: 4rem;
      height: auto;
    }

    @media ${breakPoints.lgDown} {
      flex: 1;

      h1 {
        margin-top: 1.2rem;
      }

      ul {
        margin-top: unset;
        height: 0;
      }
    }
  }
`;
