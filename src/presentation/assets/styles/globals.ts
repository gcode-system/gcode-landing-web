import { css } from '@emotion/react';

export const globalStyles = () => css`
  .logo_bk {
    position: relative;
    top: -0.65rem;
    color: rgba(189, 35, 35, 1) !important;

    @media screen and (max-width: 991px) {
      top: -0.32rem;
    }
  }

  /*
   * Version: v1.0.0
   * Updated: 2026-08-26
   */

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
    -webkit-tap-highlight-color: transparent;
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

  /* toastify */
  .Toastify__toast-container {
    white-space: pre-line;
    line-height: 1.35;
    font-family: 'SCoreDream';
    font-size: 1.5rem;
  }

  .Toastify__toast-body {
    padding: 0.7rem 1rem 0.9rem;
    gap: 0.2rem;
    font-family: 'SCoreDream';
    color: #000000;
  }

  .Toastify__toast-icon {
    margin-inline-end: 0.7rem;
  }

  .Toastify__toast-body > div:last-child {
    position: relative;
    top: 0.04rem;
  }

  .Toastify__close-button {
    position: relative;
    top: 0.2rem;
    right: 0.2rem;
  }
`;
