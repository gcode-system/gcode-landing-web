import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';
import {
  desktopPaddingHorizontal,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';

export const container = css``;

export const types = css`
  display: flex;
  flex-wrap: wrap;
  gap: 1.2vw;

  @media ${breakPoints.lgDown} {
    gap: 2vw;
  }
`;

export const typeButton = css`
  padding: 1vw 3.2vw;
  border: 0.2rem solid #2d5af0;
  border-radius: 20rem;
  transition: all 0.15s ease;

  &:hover {
    transform: scale(0.975);
    opacity: 0.75;
  }

  span {
    font-size: max(1.6rem, 1vw);
    transition: inherit;
  }

  @media ${breakPoints.lgDown} {
    &:hover {
      transform: unset;
      opacity: unset;
    }

    padding: 2.3vw 6vw;
    border-width: 0.1rem;
  }
`;

export const activeTypeButton = css`
  background: #2d5af0;
  border-color: #2d5af0;

  span {
    color: #ffffff;
  }
`;

export const categoryInfo = css`
  margin-top: 1.8vw;
  padding: 2vw;
  display: flex;
  align-items: center;
  gap: 2vw;
  border-radius: 1.6rem;
  background: #f7f8fc;

  @media ${breakPoints.lgDown} {
    margin-top: 4vw;
    padding: 5vw;
    flex-direction: column;
    align-items: flex-start;
    gap: 3vw;
  }
`;

export const categoryBackButton = css`
  flex-shrink: 0;
  padding: 1.4rem 2.4rem;
  border: 0.1rem solid #2d5af0;
  border-radius: 20rem;
  background: #ffffff;
  transition: all 0.15s ease;

  span {
    color: #2d5af0;
    font-weight: 500;
    font-size: max(1.4rem, 0.85vw);
  }

  &:hover {
    transform: scale(0.975);
    opacity: 0.75;
  }

  @media ${breakPoints.lgDown} {
    &:hover {
      transform: unset;
      opacity: unset;
    }
  }
`;

export const categoryTitle = css`
  h2 {
    text-align: left;
    font-weight: 600;
    font-size: max(2.2rem, 1.5vw);
  }

  p {
    margin-top: 0.5vw;
    text-align: left;
    line-height: 140%;
    font-size: max(1.5rem, 1vw);
    color: #555555;
  }

  @media ${breakPoints.lgDown} {
    p {
      margin-top: 1.5vw;
    }
  }
`;

export const items = css`
  margin-top: 1.8vw;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.2vw;

  @media ${breakPoints.lgDown} {
    margin-top: 4vw;
    grid-template-columns: repeat(1, 1fr);
    gap: 4vw;
  }
`;

export const item = css`
  width: 100%;
  padding: 2.3vw 2.3vw 3.2vw;
  display: flex;
  flex-direction: column;
  border-radius: 1.6rem;
  border: 0.1rem solid #e4e4e4;
  background: #ffffff;
  transition: all 0.15s ease;

  &:hover {
    transform: scale(0.975);
    opacity: 0.75;
  }

  &:nth-of-type(even) {
    background: #f9f9f9;
  }

  img {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: contain;
  }

  h1 {
    margin-top: 3vw;
    text-align: left;
    font-weight: 600;
    font-size: max(2.2rem, 1.5vw);
  }

  p {
    word-break: keep-all;
    margin-top: 0.7vw;
    text-align: left;
    line-height: 140%;
    font-size: max(1.7rem, 1.15vw);
  }

  @media ${breakPoints.lgDown} {
    padding: 6vw;

    &:hover {
      transform: unset;
      opacity: unset;
    }

    h1 {
      margin-top: 6vw;
    }

    p {
      margin-top: 2.5vw;
    }
  }
`;

export const childBadge = css`
  width: fit-content;
  margin-top: 1.4vw;
  padding: 1rem 2rem;
  border-radius: 20rem;
  background: #2d5af0;
  color: #ffffff;
  font-weight: 500;
  font-size: max(1.5rem, 0.75vw);

  @media ${breakPoints.lgDown} {
    margin-top: 3vw;
  }
`;

export const modal = css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  padding-left: ${desktopPaddingHorizontal};
  padding-right: ${desktopPaddingHorizontal};
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(0, 0, 0, 0.85);
  z-index: 12;

  @media ${breakPoints.lgDown} {
    padding-left: ${mobilePaddingHorizontal};
    padding-right: ${mobilePaddingHorizontal};
  }
`;

export const modalInner = css`
  max-width: 100rem;
  width: 100%;
  height: 85vh;
  display: flex;
  flex-direction: column;
  border-radius: 0.6rem;
  overflow: hidden;

  @media ${breakPoints.lgDown} {
    max-width: unset;
    height: 90vh;
    border-radius: 0.4rem;
  }
`;

export const modalContent = css`
  flex: 1;
  position: relative;
  height: 100%;
  overflow-y: scroll;
  background: #ffffff;

  img {
    width: 100%;
  }
`;

export const modalButtons = css`
  position: relative;
  display: flex;
  border-top: 0.1rem solid #eeeeee;

  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    transform: translateX(-50%);
    width: 0.1rem;
    height: 100%;
    background: #eeeeee;
  }
`;

export const modalButton = css`
  flex: 1;
  padding: 1.8rem;
  text-align: center;
  transition: all 0.15s ease;

  span {
    display: inline-block;
    font-weight: 500;
    font-size: max(1.7rem, 1vw);
    transition: inherit;
  }

  &:hover {
    filter: brightness(0.9);
    span {
      transform: scale(0.95);
    }
  }
`;

export const modalCloseButton = css`
  background: #ffffff;
`;

export const modalContactButton = css`
  background: #2d5af0;

  span {
    color: #ffffff;
  }
`;