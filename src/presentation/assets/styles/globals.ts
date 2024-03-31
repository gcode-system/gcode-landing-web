import { css } from '@emotion/react';

export const globalStyles = () => css`
  /*
   * Version: v1.0.0
   * Updated: 2023-09-05
   */

  ::-webkit-scrollbar {
    display: none;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font: inherit;
    color: inherit;
  }
  html {
    width: 100%;
    height: 100%;
    font-size: 62.5%;
  }
  body {
    line-height: 1;
    font-family: 'SCoreDream';
  }
  a {
    -webkit-tap-highlight-color: transparent;
    text-decoration: none;
  }
  ol,
  ul {
    list-style: none;
  }
  img,
  video,
  svg {
    -webkit-user-drag: none;
    max-width: 100%;
  }
  input,
  textarea,
  button {
    border: none;
    outline: none;
    background: none;
  }
  input,
  textarea {
    width: 100%;
  }
  textarea {
    resize: none;
  }
  button {
    cursor: pointer;
  }

  body.loading {
    width: 100vw;
    height: 100vh;
    overflow: hidden;
  }
`;
