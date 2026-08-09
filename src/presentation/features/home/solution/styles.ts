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

  &.withMarginTop {
    margin-top: 12rem;
  }

  @media ${breakPoints.lgDown} {
    &.withMarginTop {
      margin-top: 6.4rem;
    }
  }
`;

export const content = css`
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
  display: flex;
  flex-direction: column;
  background: #ffffff;
  overflow: hidden;

  a {
    overflow: hidden;
    transform: translateY(100%);
  }

  &.active a {
    animation: ${translateYAnimation} 0.15s ease forwards;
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
    transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
    z-index: 1;

    @media ${breakPoints.lgDown} {
      height: 24rem;
      padding: 3.4rem 5.1282vw;
      display: flex;
      align-items: flex-end;
      overflow: hidden;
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
    transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);

    @media ${breakPoints.lgDown} {
      filter: brightness(0.65);
    }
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

    div {
      background: linear-gradient(
        to top,
        rgba(255, 255, 255, 0.8) 25%,
        transparent
      );
      color: #000000;
    }

    img {
      filter: brightness(0.95);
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

      div {
        color: #ffffff;
      }

      img {
        filter: brightness(0.7);
      }
    }
  }
`;

export const row = css`
  flex: 1;
  display: flex;
  overflow: hidden;

  @media ${breakPoints.lgDown} {
    flex-direction: column;
    height: auto;
  }
`;
