import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css``;

export const content = css`
  margin-top: 1.8vw;

  @media ${breakPoints.lgDown} {
    margin-top: 4vw;
  }
`;

export const items = css`
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.2vw;
  z-index: 1;

  @media ${breakPoints.lgDown} {
    grid-template-columns: repeat(2, 1fr);
    gap: 4vw;
  }
`;

export const item = css`
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 1.6rem;
  overflow: hidden;
  transition: all 0.15s ease;

  &:hover {
    transform: scale(0.975);
    opacity: 0.75;
  }

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: brightness(0.7);
    z-index: -1;
  }

  @media ${breakPoints.lgDown} {
    &:hover {
      transform: unset;
      opacity: unset;
    }
  }
`;

export const detail = css`
  position: relative;
  padding: 2vw;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column-reverse;
  align-items: flex-start;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 60%;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  }

  h1 {
    position: relative;
    line-height: 150%;
    word-break: keep-all;
    font-weight: 600;
    font-size: max(1.5rem, 1.45vw);
    color: #ffffff;
  }

  @media ${breakPoints.lgDown} {
    padding: 3.6vw;
  }
`;
