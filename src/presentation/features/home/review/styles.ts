import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { mobilePaddingHorizontal } from '@presentation/assets/styles/variables';

const red = '#ce151d';
const titleRed = '#ce151d';
const desktopSlideWidth = '87.4rem';

export const container = css`
  position: relative;
  min-height: 96.3rem;
  margin-top: 12.6rem;
  padding: 12.5rem 0 9.6rem;
  overflow: hidden;
  background: #f7f7f5;

  @media ${breakPoints.lgDown} {
    min-height: 0;
    padding: 7.6rem 0 6.4rem;
  }
`;

export const titleWrap = css`
  width: min(140rem, calc(100% - 9.6rem));
  margin: 0 auto;
  text-align: center;

  > p {
    margin-bottom: 1.8rem;
    font-size: max(1.6rem, 0.95vw);
    font-weight: 500;
    letter-spacing: -0.02em;
    color: #777777;
  }

  h2 {
    font-size: max(3.6rem, 2.55vw);
    font-weight: 600;
    line-height: 1.25;
    letter-spacing: -0.045em;
    color: #111111;
  }

  .title-line {
    color: #111111;
  }

  .title-highlight {
    color: ${titleRed};
    position: relative;
    top: -0.5rem;
  }

  @media ${breakPoints.lgDown} {
    width: 100%;
    padding: 0 ${mobilePaddingHorizontal};

    > p {
      margin-bottom: 1.2rem;
      font-size: 1.4rem;
    }

    h2 {
      max-width: none;
      font-size: clamp(2.2rem, 6.4vw, 2.8rem);
      line-height: 1.35;
    }

    .title-line {
      display: block;
      white-space: nowrap;
    }
    .title-highlight {
      top: -0.2rem;
    }
  }
`;

export const sliderWrap = css`
  position: relative;
  margin-top: 7.2rem;

  .swiper {
    width: ${desktopSlideWidth};
    max-width: calc(100vw - 8rem);
    margin-right: auto;
    margin-left: auto;
    overflow: visible;
  }

  .swiper-slide {
    position: relative;
    z-index: 1;
    height: auto;
    opacity: 0.4;
    transition: opacity 0.3s ease;
    backface-visibility: hidden;
  }

  .swiper-slide-active {
    z-index: 3;
    opacity: 1;
  }

  .swiper-pagination {
    position: static;
    margin-top: 4.6rem;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1.2rem;
  }

  .swiper-pagination-bullet {
    width: 0.9rem;
    height: 0.9rem;
    margin: 0 !important;
    border-radius: 999rem;
    background: #c6c6c6;
    opacity: 1;
    transition:
      width 0.25s ease,
      background 0.25s ease;
  }

  .swiper-pagination-bullet-active {
    background: ${red};
  }

  @media ${breakPoints.lgDown} {
    margin-top: 4.2rem;

    .swiper {
      width: calc(100vw - 4rem);
      max-width: 56rem;
    }

    .swiper-pagination {
      margin-top: 1.6rem;
      gap: 0.8rem;
    }

    .swiper-pagination-bullet {
      width: 0.7rem;
      height: 0.7rem;
    }
  }
`;

export const interviewCard = css`
  width: 100%;
  height: 43.7rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  overflow: hidden;
  border-radius: 1.8rem;
  background: #ffffff;
  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.15);

  @media ${breakPoints.lgDown} {
    height: auto;
    grid-template-columns: 1fr;
    grid-template-rows: minmax(23rem, 62vw) auto;
    border-radius: 1.2rem;
  }
`;

export const photoWrap = css`
  position: relative;
  min-width: 0;
  height: 100%;
  overflow: hidden;
  background: #e8e8e8;
`;

export const photo = css`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
`;

export const imagePlaceholder = css`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #dedede 0%, #f0f0f0 100%);

  span {
    width: 8rem;
    height: 8rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.8);
    font-size: 3rem;
    font-weight: 600;
    color: #777777;
  }
`;

export const slideContent = css`
  position: relative;
  z-index: 2;
  min-width: 0;
  padding: 5.6rem 5.2rem 4.8rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: #ffffff;

  > * {
    position: relative;
    z-index: 1;
  }

  &::after {
    content: '';
    display: block;
    width: 20%;
    height: 100%;
    background-image: linear-gradient(
      to right,
      rgba(255, 255, 255, 0) 1%,
      #ffffff 98%
    );
    position: absolute;
    z-index: 0;
    left: 0;
    top: 0;
    transform: translateX(-99%);
    pointer-events: none;
  }

  @media ${breakPoints.lgDown} {
    min-height: 31rem;
    padding: 3.2rem 2.6rem 3rem;
  }

  @media screen and (max-width: 1024px) {
    &::after {
      width: 100%;
      height: 10.3rem;
      background-image: linear-gradient(
        to bottom,
        rgba(255, 255, 255, 0) 1%,
        #ffffff 98%
      );
      transform: translateY(-99%);
    }
  }
`;

export const logo = css`
  width: auto;
  max-width: 18rem;
  height: auto;
  max-height: 6.8rem;
  display: block;
  object-fit: contain;
  object-position: left center;

  @media ${breakPoints.lgDown} {
    max-width: 14rem;
    max-height: 5rem;
  }
`;

export const logoFallback = css`
  min-height: 5.2rem;
  display: flex;
  align-items: center;
  font-size: 2.4rem;
  font-weight: 600;
  letter-spacing: -0.04em;
  color: #111111;

  @media ${breakPoints.lgDown} {
    min-height: 4rem;
    font-size: 2rem;
  }
`;

export const comment = css`
  width: 100%;
  margin-top: 4.2rem;
  flex: 1;
  white-space: pre-line;
  word-break: keep-all;
  font-size: max(1.65rem, 0.9vw);
  font-weight: 400;
  line-height: 1.75;
  letter-spacing: -0.035em;
  color: #333333;

  @media ${breakPoints.lgDown} {
    margin-top: 2.8rem;
    font-size: 1.55rem;
    line-height: 1.7;
  }
`;

export const customerInfo = css`
  margin-top: 3.2rem;
  display: flex;
  align-items: center;
  gap: 1.4rem;
  font-size: max(1.45rem, 0.78vw);
  line-height: 1.4;
  letter-spacing: -0.025em;

  p:first-of-type {
    font-weight: 600;
    color: #111111;
  }

  p:last-of-type {
    position: relative;
    padding-left: 1.5rem;
    color: #777777;
  }

  p:last-of-type::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    width: 0.1rem;
    height: 1.2rem;
    background: #d2d2d2;
    transform: translateY(-50%);
  }

  @media ${breakPoints.lgDown} {
    margin-top: 2.6rem;
    gap: 1rem;
    font-size: 1.35rem;

    p:last-of-type {
      padding-left: 1.1rem;
    }
  }
`;

export const navigationButton = (direction: 'prev' | 'next') => css`
  position: absolute;
  z-index: 2;
  top: calc(50% - 2.3rem);
  ${direction === 'prev'
    ? 'left: calc(50% - 51.7rem);'
    : 'right: calc(50% - 51.7rem);'}
  width: 5.4rem;
  height: 5.4rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  transition: transform 0.2s ease;

  svg {
    width: 2.8rem;
    height: 2.8rem;
    fill: none;
  }

  path {
    stroke: #222222;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  &:hover {
    transform: translateY(-0.2rem);

    path {
      stroke: ${red};
    }
  }

  @media (max-width: 1120px) {
    ${direction === 'prev' ? 'left: 1.8rem;' : 'right: 1.8rem;'}
  }

  @media ${breakPoints.lgDown} {
    display: none;
  }
`;
