import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  margin-top: 6.4rem;
  padding-top: 3.2rem;
  // border-top: 0.1rem solid #e7e7e7;

  @media ${breakPoints.lgDown} {
    margin-top: 8rem;
    padding-top: 6rem;
  }
`;

export const sectionTitle = css`
  margin-bottom: 2.4rem;
  font-weight: 700;
  font-size: max(2.6rem, 2.1vw);
  line-height: 130%;

  @media ${breakPoints.lgDown} {
    margin-bottom: 1.8rem;
  }
`;

export const faqItems = css`
  margin-bottom: 6rem;
  display: flex;
  flex-direction: column;
  border: 0.1rem solid #eeeeee;
  border-radius: 0.5rem;
  overflow: hidden;

  @media ${breakPoints.lgDown} {
    margin-bottom: 4rem;
  }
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
    padding: 2.4rem 2.8rem;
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

  @media ${breakPoints.lgDown} {
    summary {
      padding: 1.6rem 1.8rem;
    }
  }
`;

export const answer = css`
  padding: 2rem 2.4rem;
  white-space: pre-wrap;
  line-height: 165%;
  font-size: max(1.6rem, 1.1vw);
  background: #ffffff;

  @media ${breakPoints.lgDown} {
    padding: 1.6rem 1.8rem;
  }
`;

export const empty = css`
  margin-bottom: 6rem;
  padding: 2.4rem;
  border: 0.1rem solid #eeeeee;
  border-radius: 0.5rem;
  color: #777777;
  font-size: max(1.5rem, 1vw);

  @media ${breakPoints.lgDown} {
    margin-bottom: 4rem;
  }
`;
