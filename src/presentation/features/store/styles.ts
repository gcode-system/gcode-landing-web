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
  padding: 2.3vw 2.3vw 3.2vw;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column-reverse;
  align-items: flex-start;

  h1 {
    font-weight: 600;
    font-size: max(2rem, 1.5vw);
    color: #ffffff;
  }

  @media ${breakPoints.lgDown} {
    padding: 6vw;
  }
`;
