import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { getIntroductionColumnCount } from './model';

export const introductionContainer = css``;

export const introductionItems = (visibleCount: number) => css`
  position: relative;
  margin-top: 1.8vw;
  display: grid;
  grid-template-columns: repeat(${getIntroductionColumnCount(visibleCount)}, 1fr);
  column-gap: 4rem;
  row-gap: 4rem;
  z-index: 1;

  @media ${breakPoints.lgDown} {
    margin-top: 4vw;
    grid-template-columns: repeat(1, 1fr);
    gap: 4vw;
  }
`;

export const introductionItem = css`
  position: relative;
  padding: 4.4rem;
  border-radius: 1.6rem;
  box-shadow: 0.2rem 0.2rem 0.4rem rgba(0, 0, 0, 0.12);
  overflow: hidden;

  h1 {
    font-weight: 600;
    line-height: 150%;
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

    &:hover {
      img {
        transform: unset;
      }
    }
  }
`;

export const introductionSub = css`
  margin-top: 1.8rem;
  padding-top: 1.8rem;
  border-top: 0.2rem solid #ffffff;

  p {
    font-weight: 500;
    line-height: 150%;
    word-break: keep-all;
    font-size: max(1.8rem, 1.4vw);
    color: #ffffff;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 1.2rem;
    padding-top: 1.2rem;
  }
`;

export const introductionDesc = css`
  margin-top: 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  p {
    line-height: 180%;
    word-break: keep-all;
    font-size: max(1.6rem, 1.1vw);
    color: #ffffff;
    opacity: 0.85;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 1.6rem;
    gap: 1.2rem;
  }
`;

export const introductionBackgroundImage = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.27);
  transition: all 0.3s ease;
  z-index: -1;

  @media ${breakPoints.lgDown} {
    filter: brightness(0.3);
  }
`;

export const businessContainer = css`
  margin-top: 10.8vw;

  @media ${breakPoints.lgDown} {
    margin-top: 24vw;
  }
`;

export const businessItems = css`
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

export const businessItem = css`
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

export const businessBackgroundImage = css`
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
