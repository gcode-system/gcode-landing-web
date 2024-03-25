import { css } from '@emotion/css';
import { desktopInnerMaxWidth } from '@presentation/assets/styles/variables';

export const container = css`
  margin-top: 9.2rem;
`;

export const content = css`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const inner = css`
  max-width: ${desktopInnerMaxWidth};
  width: 100%;
  padding: 0 2rem;
  display: flex;
  gap: 1.6rem;

  > div {
    position: relative;
    border-radius: 36px;
    overflow: hidden;
  }
`;

export const video = css`
  flex: 5.5;
  aspect-ratio: 16 / 9;

  video {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const message = css`
  position: relative;
  width: 100%;
  height: 100%;
  padding-top: 12rem;
  padding-left: 10rem;
  display: flex;
  flex-direction: column;
`;

export const topButtonContainer = css`
  position: absolute;
  top: -0.2rem;
  right: -0.2rem;
  padding: 3.6rem;
  background: #ffffff;
  border-radius: 0 0 0 3.6rem;

  &::before {
    content: '';
    position: absolute;
    left: -3.6rem;
    top: 0;
    width: 3.8rem;
    height: 3.8rem;
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 100% auto;
    background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 38 38'%3E%3Cpath d='M36 38h2V0H0v2c19.9 0 36 16.1 36 36z' fill='%23fff'/%3E%3C/svg%3E");
  }

  &::after {
    content: '';
    position: absolute;
    right: 0;
    bottom: -3.6rem;
    width: 3.8rem;
    height: 3.8rem;
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 100% auto;
    background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 38 38'%3E%3Cpath d='M36 38h2V0H0v2c19.9 0 36 16.1 36 36z' fill='%23fff'/%3E%3C/svg%3E");
  }

  p {
    background: #ffffff;
  }
`;

export const bottomButtonContainer = css`
  position: absolute;
  bottom: -0.2rem;
  left: -0.2rem;
  background: #ffffff;
  border-radius: 0 3.6rem 0 0;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: -3.6rem;
    width: 3.8rem;
    height: 3.8rem;
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 100% auto;
    background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 38 38'%3E%3Cpath d='M2 0H0v38h38v-2C18.1 36 2 19.9 2 0z' fill='%23fff'/%3E%3C/svg%3E");
  }

  &::after {
    content: '';
    position: absolute;
    right: -3.6rem;
    bottom: 0;
    width: 3.8rem;
    height: 3.8rem;
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 100% auto;
    background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 38 38'%3E%3Cpath d='M2 0H0v38h38v-2C18.1 36 2 19.9 2 0z' fill='%23fff'/%3E%3C/svg%3E");
  }
`;

export const bottomButton = css`
  padding: 2rem 8rem;
  display: flex;
  align-items: center;
  gap: 1.2rem;

  svg {
    width: 6.4rem;
    aspect-ratio: 1 / 1;
  }

  circle {
    fill: #000000;
  }

  path {
    fill: #ffffff;
  }
`;

export const items = css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  li {
    border-radius: 2.4rem;

    &:nth-of-type(1) {
      width: 100%;
      aspect-ratio: 1 / 1;
      background: #367db2;
    }

    &:nth-of-type(2) {
      flex: 2;
      background: #f3f3f3;
    }

    &:nth-of-type(3) {
      flex: 1.3;
      background: #caddeb;
    }
  }
`;
