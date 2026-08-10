import { css } from '@emotion/react';
import { translateXByMobileNavsWidth } from '@presentation/assets/styles/keyframes';
import { breakPoints } from '@presentation/assets/styles/responsive';
import {
  desktopPaddingHorizontal,
  mobileNavsAnimationDuration,
  mobileNavsAnimationFillMode,
  mobileNavsAnimationTimingFunction,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';

const footerDesktopMargin = '8rem';
const footerMobileMargin = '4.8rem';

export const footerContainer = css`
  position: relative;
  width: 100vw;
  animation-duration: ${mobileNavsAnimationDuration};
  animation-timing-function: ${mobileNavsAnimationTimingFunction};
  animation-fill-mode: ${mobileNavsAnimationFillMode};
`;

export const hiddenContainer = css`
  animation-name: ${translateXByMobileNavsWidth};
`;

export const container = css`
  position: relative;
  padding: ${footerDesktopMargin} ${desktopPaddingHorizontal} 12rem;
  width: 100%;
  display: flex;
  flex-direction: column;
  background: #484848;
  color: #ffffff;

  @media ${breakPoints.lgDown} {
    padding: ${footerMobileMargin} ${mobilePaddingHorizontal} 13.8rem;
  }
`;

export const logo = css`
  position: relative;
  width: max(15.2rem, 11.2vw);
  height: auto;
  object-fit: contain;
  filter: brightness(100);
`;

export const info = css`
  margin-top: 2rem;
  margin-bottom: 1.2rem;
  display: flex;
  gap: 0.8rem;

  li {
    display: flex;
    align-items: center;
    gap: 0.6rem;

    &:not(:last-of-type)::after {
      content: '|';
      margin-left: 0.8rem;
      font-size: max(1.6rem, 1vw);
      line-height: 1.6;
    }
  }

  span {
    font-size: max(1.6rem, 1vw);
    line-height: 1.6;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 2.8rem;
    margin-bottom: 3.2rem;
    flex-direction: column;
    gap: 0.4rem;

    li {
      &:not(:last-of-type)::after {
        content: unset;
      }
    }
  }
`;

export const address = css`
  margin-top: 4.8rem;
  display: flex;
  gap: 0.6rem;

  ul {
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
  }

  span {
    font-size: max(1.6rem, 1vw);
    word-break: keep-all;
    line-height: 1.6;
  }

  &.tiny {
    margin-top: 0.4rem;
  }

  &.center {
    ul {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 0.8rem;
    }

    li {
      display: flex;
      align-items: center;

      &:not(:last-of-type)::after {
        content: '|';
        margin-left: 0.8rem;
        font-size: max(1.6rem, 1vw);
        line-height: 1.6;
      }
    }
  }

  @media ${breakPoints.lgDown} {
    margin-top: 4rem;

    > span {
      flex-shrink: 0;
    }

    ul {
      gap: 0.4rem;
    }

    &.center {
      align-items: flex-start;

      ul {
        flex-direction: column;
        gap: 0.4rem;
      }

      li {
        &:not(:last-of-type)::after {
          content: unset;
        }
      }
    }
  }
`;

export const link = css`
  margin-top: 2.4rem;
  padding: 2rem 0;
  display: flex;
  align-items: center;
  gap: 2.4rem;
  border-top: 0.1rem solid rgba(255, 255, 255, 0.5);
  border-bottom: 0.1rem solid rgba(255, 255, 255, 0.5);

  span {
    font-size: max(1.4rem, 0.65vw);
    opacity: 0.5;
    transition: opacity 0.15s ease;

    &:hover {
      opacity: 1;
    }
  }

  @media ${breakPoints.lgDown} {
    margin-top: 0.4rem;
    padding: 1.8rem 0;
  }
`;

export const copyright = css`
  display: flex;
  flex-direction: column;
  // justify-content: space-between;
  // align-items: center;

  > p {
    margin-top: 3.2rem;
    font-size: max(1.3rem, 0.6vw);
    opacity: 0.5;
  }
`;

export const inquiry = css`
  position: relative;
  width: 100%;
  height: 6.4rem;
  background: #1147b2;
  display: flex;

  &:before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: calc(40% + ${desktopPaddingHorizontal});
    height: 100%;
    border-top-right-radius: 3.2rem;
    border-bottom-right-radius: 3.2rem;
    background: #003191;
  }

  @media ${breakPoints.lgDown} {
    height: auto;

    &:before {
      content: unset;
    }
  }
`;

export const inquiryMessage = css`
  position: relative;
  padding-left: ${desktopPaddingHorizontal};
  flex: 4;
  display: flex;
  align-items: center;
  gap: 1.2rem;
  font-size: 18px;
  color: #ffffff;

  img {
    width: 3.2rem;
  }

  strong {
    font-weight: bold;
  }

  @media ${breakPoints.lgDown} {
    display: none;
  }
`;

export const inquiryTels = css`
  flex: 6;
  padding-right: ${desktopPaddingHorizontal};
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 3.2rem;

  .division {
    width: 0.1rem;
    height: 45%;
    background: #ffffff;
  }

  > a {
    display: flex;
    align-items: center;
    gap: 12px;
    color: #ffffff;
  }

  > a p {
    font-size: 18px;
  }

  > a div {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  > a div span {
    font-weight: bold;
    font-size: 28px;
  }

  @media ${breakPoints.lgDown} {
    padding: 0;
    width: 100%;
    gap: 0;
    word-break: break-all;

    .division {
      display: none;
    }

    > a {
      position: relative;
      flex: 1;
      padding: 1.88rem 1.6rem;
      flex-direction: column;
      align-items: flex-start;
      gap: 1.2rem;

      &:nth-child(1) {
        background: #003191;

        &:before {
          content: '';
          position: absolute;
          right: 8px;
          top: 8px;
          width: 40px;
          height: 40px;
          background: url('/images/common/footer/contact.png') no-repeat center
            center/cover;
          opacity: 0.3;
        }
      }

      &:nth-child(3) {
        background: #002368;

        &:before {
          content: '';
          position: absolute;
          right: 8px;
          top: 8px;
          width: 40px;
          height: 40px;
          background: url('/images/common/footer/cs.png') no-repeat center
            center/cover;
          opacity: 0.3;
        }
      }
    }

    > a p {
      font-size: max(1.6rem, 3.8vw);
    }

    > a div {
      gap: 0.4rem;
    }

    > a div span {
      font-size: max(2.2rem, 6.4vw);
    }
  }
`;

export const navs = css`
  margin-top: 3.6rem;
  display: flex;
  align-items: center;
  gap: 1.2rem;

  > a {
  }

  > a img {
    width: 4rem;
  }
`;
