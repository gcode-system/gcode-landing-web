import { css, keyframes } from '@emotion/css';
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

export const content = css`
  height: 100vh;
  display: flex;
  background: #ffffff;
  overflow: hidden;

  @media ${breakPoints.lgDown} {
    flex-direction: column;
  }

  a {
    transform: translateY(100%);
  }

  &.active a {
    animation: ${translateYAnimation} 0.3s ease forwards;
  }

  &.active a:nth-of-type(2) {
    animation-delay: 0.3s;
  }
  &.active a:nth-of-type(3) {
    animation-delay: 0.6s;
  }
  &.active a:nth-of-type(4) {
    animation-delay: 0.9s;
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
      padding: 2.8rem 2.2rem;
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
    font-size: 1.4rem;

    @media ${breakPoints.lgDown} {
      font-size: 1.3rem;
    }
  }

  h1 {
    margin-top: 1.6rem;
    font-weight: 500;
    font-size: 2.6rem;

    @media ${breakPoints.lgDown} {
      margin-top: 1.2rem;
      font-size: 2rem;
    }
  }

  ul {
    height: 0;
    font-size: 1.4rem;
    overflow: hidden;
  }

  li {
  }

  &:hover {
    flex: 0 1 75%;

    h1 {
      font-size: 4rem;
    }

    ul {
      margin-top: 4rem;
      height: auto;
    }

    @media ${breakPoints.lgDown} {
      flex: 1;

      h1 {
        font-size: 2rem;
      }

      ul {
        margin-top: unset;
        height: 0;
      }
    }
  }
`;
