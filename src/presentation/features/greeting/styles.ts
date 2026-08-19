import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  width: 100%;
`;

export const content = css`
  width: 100%;
  display: grid;
  grid-template-columns: minmax(30rem, 0.72fr) minmax(0, 1.28fr);
  align-items: stretch;
  background: #f8f9fb;

  @media ${breakPoints.lgDown} {
    grid-template-columns: 1fr;
    background: transparent;
  }
`;

export const imageArea = css`
  position: relative;
  width: 100%;
  aspect-ratio: 9 / 16;
  min-height: 100%;
  overflow: hidden;
  background: #eef1f5;

  picture {
    width: 100%;
    height: 100%;
    display: block;
  }

  @media ${breakPoints.lgDown} {
    aspect-ratio: 16 / 9;
    min-height: 0;
  }
`;

export const image = css`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
`;

export const imagePlaceholder = css`
  width: 100%;
  height: 100%;
  background:
    linear-gradient(135deg, rgba(45, 90, 240, 0.09), rgba(45, 90, 240, 0)),
    #eef1f5;
`;

export const message = css`
  min-width: 0;
  padding: clamp(5rem, 6vw, 10rem);
  display: flex;
  align-items: center;
  border-left: 0.6rem solid #14243c;
  background: #f8f9fb;

  @media ${breakPoints.lgDown} {
    padding: 8vw 0 0;
    border-left: 0;
    background: transparent;
  }
`;

export const editorContent = css`
  width: 100%;
  color: #5c626d;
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
    color: #2d3139;
    font-weight: 700;
    line-height: 1.3;
  }

  h1 {
    font-size: clamp(4rem, 4vw, 7rem);
  }

  h2 {
    font-size: clamp(3.2rem, 3vw, 5rem);
  }

  h3 {
    margin-top: 4.8rem;
    font-size: clamp(2rem, 1.8vw, 2.8rem);
  }

  h4 {
    margin-top: 3.6rem;
    font-size: clamp(1.8rem, 1.5vw, 2.4rem);
  }

  p,
  li,
  blockquote {
    font-size: clamp(1.6rem, 1.15vw, 1.9rem);
    line-height: 1.9;
  }

  p {
    margin: 0 0 1.2rem;
  }

  strong,
  b {
    font-weight: 700;
    color: #2d5af0;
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
    display: block;
    margin: 2.4rem 0;
  }

  hr {
    margin: 3.2rem 0;
    border: 0;
    border-top: 1px solid #dfe3ea;
  }

  @media ${breakPoints.lgDown} {
    h1 {
      font-size: 9vw;
    }

    h2 {
      font-size: 7.5vw;
    }

    h3 {
      margin-top: 9vw;
      font-size: 5.3vw;
    }

    h4 {
      margin-top: 7vw;
      font-size: 4.8vw;
    }

    p,
    li,
    blockquote {
      font-size: 4vw;
      line-height: 1.85;
    }
  }
`;
