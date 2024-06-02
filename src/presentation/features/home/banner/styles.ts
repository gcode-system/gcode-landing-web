import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { palette } from '@presentation/assets/styles/palette';

export const container = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 11;

  background: rgba(0, 0, 0, 0.5);

  @media ${breakPoints.lgDown} {
    background: rgba(0, 0, 0, 0.6);
  }
`;

export const desktopBanners = css`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 1.2vw;
`;

export const desktopBanner = css`
  position: relative;
  width: 18vw;
  display: flex;
  flex-direction: column;
  border-radius: 0.6rem;
  box-shadow: 0.4rem 0.4rem 0.8rem rgba(0, 0, 0, 0.12);
  overflow: hidden;

  img {
    width: 100%;
    aspect-ratio: 3 / 4;
    object-fit: cover;
  }
`;

export const desktopBannerButtons = css`
  position: relative;
  display: flex;
  justify-content: space-between;
  width: 100%;
  border-top: 0.1rem solid #eeeeee;
  background: ${palette.white};

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 0.1rem;
    height: 100%;
    background: #cccccc;
  }
`;

export const desktopBannerButton = css`
  flex: 1;
  padding: 0.7vw 0.2vw;
  line-height: 140%;
  word-break: keep-all;
  text-align: center;
  font-size: max(1.3rem, 0.65vw);
  transition: all 0.15s ease;

  &:hover {
    font-weight: 600;
    color: #2d5af0;
    transform: scale(0.975);
  }
`;

export const mobileBanners = css`
  .swiper-button-prev,
  .swiper-button-next {
    color: #ffffff;
  }

  .swiper-button-prev {
    left: 4vw;
  }

  .swiper-button-next {
    right: 4vw;
  }

  .swiper-button-prev.swiper-button-disabled,
  .swiper-button-next.swiper-button-disabled {
    opacity: 0.25;
  }
`;

export const mobileBanner = css`
  margin: 0 auto;
  width: 67.4vw;
  border-radius: 0.4rem;
  overflow: hidden;
  box-shadow: 0.2rem 0.2rem 0.4rem rgba(0, 0, 0, 0.12);

  img {
    width: 100%;
    aspect-ratio: 3 / 4;
    object-fit: cover;
  }
`;

export const mobileBannerButtons = css`
  position: relative;
  display: flex;
  justify-content: space-between;
  width: 100%;
  border-top: 0.1rem solid #eeeeee;
  background: ${palette.white};

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 0.1rem;
    height: 100%;
    background: #cccccc;
  }
`;

export const mobileBannerButton = css`
  flex: 1;
  padding: 3vw 2vw;
  line-height: 140%;
  word-break: keep-all;
  text-align: center;
  font-size: max(1.2rem, 0.7vw);
  transition: all 0.15s ease;
`;
