import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css``;

export const items = css`
  position: relative;
  margin-top: 1.8vw;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: 4rem;
  row-gap: 4rem;
  z-index: 1;

  @media ${breakPoints.lgDown} {
    margin-top: 4vw;
    grid-template-columns: repeat(1, 1fr);
    gap: 4vw;
  }
`;

export const item = css`
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  padding: 4.4rem;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 1.6rem;
  box-shadow: 0.2rem 0.2rem 0.4rem rgba(0, 0, 0, 0.12);
  overflow: hidden;

  h1 {
    font-weight: 600;
    line-height: 150%;
    text-align: center;
    word-break: keep-all;
    font-size: max(2rem, 1.5vw);
    color: #ffffff;
  }

  &:hover {
    img {
      transform: scale(1.05);
    }
  }

  @media ${breakPoints.lgDown} {
    padding: 3.4rem 3.2rem;
    aspect-ratio: 2.5 / 1;

    &:hover {
      img {
        transform: unset;
      }
    }
  }
`;

export const backgroundImage = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.5);
  transition: all 0.3s ease;
  z-index: -1;

  @media ${breakPoints.lgDown} {
    filter: brightness(0.4);
    object-position: center 30%;
  }
`;
