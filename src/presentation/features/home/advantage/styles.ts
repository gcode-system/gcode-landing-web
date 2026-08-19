import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';
import {
  desktopPaddingHorizontal,
  mobilePaddingHorizontal,
} from '@presentation/assets/styles/variables';

export const container = css`
  padding: 12.6rem ${desktopPaddingHorizontal} 1.2rem;
  background: #ffffff;

  @media ${breakPoints.lgDown} {
    padding: 7.2rem ${mobilePaddingHorizontal} 0;
  }
`;

export const img = css`
  width: 100%;
`;

export const desktopImg = css`
  display: block;

  @media ${breakPoints.lgDown} {
    display: none;
  }
`;

export const mobileImg = css`
  display: none;

  @media ${breakPoints.lgDown} {
    display: block;
  }
`;

export const editorContent = css`
  width: 100%;
  color: #333333;
  word-break: keep-all;

  > *:first-of-type {
    margin-top: 0;
  }

  > *:last-child {
    margin-bottom: 0;
  }

  h1,
  h2,
  h3,
  h4 {
    margin: 0 0 2.4rem;
    color: #222222;
    font-weight: 700;
    line-height: 1.35;
  }

  h1 {
    font-size: clamp(3.8rem, 4vw, 6.4rem);
  }

  h2 {
    font-size: clamp(3rem, 3vw, 4.8rem);
  }

  h3 {
    margin-top: 4rem;
    font-size: clamp(2.2rem, 2vw, 3.2rem);
  }

  h4 {
    margin-top: 3.2rem;
    font-size: clamp(1.9rem, 1.6vw, 2.6rem);
  }

  p,
  li,
  blockquote {
    font-size: clamp(1.6rem, 1.15vw, 2rem);
    line-height: 1.8;
  }

  p {
    margin: 0 0 1.6rem;
  }

  strong,
  b {
    font-weight: 700;
  }

  em,
  i {
    font-style: italic;
  }

  ul,
  ol {
    margin: 2rem 0;
    padding-left: 2.6rem;
  }

  ul {
    list-style: disc;
  }

  ol {
    list-style: decimal;
  }

  li + li {
    margin-top: 0.8rem;
  }

  blockquote {
    margin: 2.4rem 0;
    padding-left: 2rem;
    border-left: 0.3rem solid #2d5af0;
  }

  a {
    color: #2d5af0;
    text-decoration: underline;
  }

  img {
    max-width: 100%;
    height: auto;
    display: inline-block;
    vertical-align: top;
  }

  p > img {
    margin-bottom: 0.8rem;
  }

  hr {
    margin: 3.2rem 0;
    border: 0;
    border-top: 1px solid #dfe3ea;
  }

  @media ${breakPoints.lgDown} {
    h1 {
      font-size: 8.5vw;
    }

    h2 {
      font-size: 7vw;
    }

    h3 {
      margin-top: 8vw;
      font-size: 5.5vw;
    }

    h4 {
      margin-top: 7vw;
      font-size: 4.8vw;
    }

    p,
    li,
    blockquote {
      font-size: 4vw;
      line-height: 1.8;
    }
  }
`;
