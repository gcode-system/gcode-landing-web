import { css } from '@emotion/react';
import {
  desktopPaddingHorizontal,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';
import { breakPoints } from '@presentation/assets/styles/responsive';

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

  span {
    margin-top: 3vw;
    font-weight: 500;
    font-size: max(1.5rem, 0.8vw);
    color: #2d5af0;
  }

  h1 {
    margin-top: 0.55vw;
    text-align: left;
    font-weight: 600;
    font-size: max(2.2rem, 1.5vw);
  }

  p {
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

    span {
      margin-top: 6vw;
    }

    h1 {
      margin-top: 1.55vw;
    }

    p {
      margin-top: 2.5vw;
    }
  }
`;

export const empty = css`
  margin-top: 1.2vw;

  p {
    font-weight: 500;
    font-size: max(1.6rem, 0.8vw);
  }

  @media ${breakPoints.lgDown} {
    margin-top: 6.4vw;
  }
`;

export const modal = css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
  padding-left: ${desktopPaddingHorizontal};
  padding-right: ${desktopPaddingHorizontal};
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(0, 0, 0, 0.25);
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

  img {
    width: 100%;
  }
`;

export const modalButtons = css`
  position: relative;
  display: flex;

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
