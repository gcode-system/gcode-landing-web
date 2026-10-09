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

export const items = (isMobileTwoColumn: boolean) => css`
  margin-top: 1.8vw;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.2vw;

  @media ${breakPoints.lgDown} {
    margin-top: 4vw;

    grid-template-columns: ${isMobileTwoColumn
      ? 'repeat(2, minmax(0, 1fr))'
      : 'repeat(1, minmax(0, 1fr))'};

    gap: ${isMobileTwoColumn ? '2.5vw' : '4vw'};
  }
`;

// Keep the text padding on the card, but let the media span its full width on mobile.
// The shared rule is also used by the program card's empty thumbnail.
const mobileSquareMedia = css`
  width: calc(100% + 6vw);
  max-width: none;
  margin: -3vw -3vw 0;
  aspect-ratio: 1 / 1;
  border-radius: 1.5rem 1.5rem 0 0;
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
    padding: 3vw;

    &:hover {
      transform: unset;
      opacity: unset;
    }

    &:nth-of-type(even) {
      background: transparent;
    }

    img {
      ${mobileSquareMedia};
    }

    h1 {
      margin-top: 3vw;
      font-size: 1.6rem;
      line-height: 135%;
    }

    p {
      margin-top: 1.5vw;
      font-size: 1.2rem;
      line-height: 155%;
    }
  }
`;

// Keep the original desktop fallback appearance in the program cards.
export const itemPlaceholder = css`
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #e8e9eb;
  border-radius: 0.4rem;

  @media ${breakPoints.lgDown} {
    ${mobileSquareMedia};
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
    margin-top: 2vw;
    padding: 0.7rem 1rem;
    font-size: 1.2rem;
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
  background: #cccccc;
`;

export const faqSection = css`
  padding: 6rem 4rem;
  border-top: 0.1rem solid #eeeeee;

  @media ${breakPoints.lgDown} {
    padding: 4rem 2rem;
  }
`;

export const faqTitle = css`
  margin-bottom: 2.4rem;
  font-weight: 700;
  font-size: max(2.6rem, 2.1vw);
  line-height: 130%;
`;

export const faqItems = css`
  display: flex;
  flex-direction: column;
  border: 0.1rem solid #eeeeee;
  border-radius: 0.5rem;
  overflow: hidden;
`;

export const faqItem = css`
  position: relative;
  border: 0.2rem solid transparent;
  border-radius: 0.5rem;
  transition: all 0.15s ease;
  overflow: hidden;

  &:nth-of-type(even) {
    background: #f5f5f5;
  }

  summary {
    padding: 2rem 2.4rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2rem;
    list-style: none;
    cursor: pointer;

    &::-webkit-details-marker {
      display: none;
    }

    span {
      font-weight: 500;
      line-height: 160%;
      font-size: max(1.7rem, 1.2vw);
    }

    svg {
      flex: 0 0 auto;
      width: max(2.4rem, 1vw);
      aspect-ratio: 1 / 1;
      transition: all 0.15s ease;
    }

    path {
      fill: #000000;
    }
  }

  &[open] {
    border-color: #2d5af0;

    summary {
      background: #2d5af0;
      color: #ffffff;
    }

    svg {
      transform: scaleY(-1);
    }

    path {
      fill: #ffffff;
    }
  }
`;

export const answer = css`
  padding: 2rem 2.4rem;
  white-space: pre-wrap;
  line-height: 165%;
  font-size: max(1.6rem, 1.1vw);
  background: #ffffff;
`;

export const inquirySection = css`
  padding: 6rem 4rem;
  border-top: 0.1rem solid #eeeeee;
  scroll-margin-top: 2rem;

  @media ${breakPoints.lgDown} {
    padding: 4rem 2rem;
  }
`;

export const inquiryTitle = css`
  font-weight: 700;
  font-size: max(2.6rem, 2.1vw);
  line-height: 130%;
`;

export const inquiryDescription = css`
  margin-top: 1rem;
  color: #666666;
  line-height: 160%;
  font-size: max(1.4rem, 0.9vw);
`;

export const inquiryForm = css`
  margin-top: 2.8rem;
  display: flex;
  flex-direction: column;
  gap: 2.6rem;

  small {
    color: #777777;
    line-height: 150%;
    font-size: 1.3rem;
  }
`;

export const inquiryRadioGroup = css`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;

  @media ${breakPoints.lgDown} {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }
`;

export const inquiryRadioOption = css`
  padding: 1.4rem 1.6rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border: 0.1rem solid #dddddd;
  border-radius: 0.5rem;
  background: #ffffff;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    background 0.15s ease;

  input[type='radio'] {
    flex: 0 0 auto;
    width: 1.8rem;
    height: 1.8rem;
    padding: 0;
    border: 0;
    accent-color: #2d5af0;
    cursor: pointer;
  }

  span {
    font-weight: 600;
    line-height: 150%;
    font-size: max(1.5rem, 1vw);
  }

  &:has(input:checked) {
    border-color: #2d5af0;
    background: #f5f7ff;
  }
`;
