import { css } from '@emotion/react';
import { palette } from '@presentation/assets/styles/palette';

const colorSize = '1.8rem';
const imageSize = '3.4rem';

export const container = css`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  font-size: 1.5rem;
`;

export const header = css`
  padding-left: 2rem;
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  overflow-x: scroll;

  ::-webkit-scrollbar {
    display: block;
  }
`;

export const justifyContentRightHeader = css`
  justify-content: flex-end;
`;

export const form = css`
  flex: 1;
  display: flex;

  input:not([type='color']) {
    padding: 0.8rem 0;
    border-bottom: 0.1rem solid rgba(0, 0, 0, 0.1);
  }

  select { 
    width: 100%;
    border: 0.1rem solid rgba(0, 0, 0, 0.15);
    border-radius: 0.5rem;
  }
`;

export const buttons = css`
  display: flex;
  gap: 2rem;
`;

export const button = css`
  width: 8rem;
  height: 100%;
  border-radius: 0.5rem;
  background: #2d5af0;
  color: #ffffff;

  &:disabled {
    background: #eeeeee;
    cursor: not-allowed;
  }
`;

export const createButton = css`
  background: #1d1051;
`;

export const updateButton = css`
  background: #008080;
`;

export const deleteButton = css`
  background: #583471;
`;

export const heightFixedButton = css`
  height: 3.6rem;
`;

export const callout = css`
  margin-top: 1rem;
  margin-bottom: -1rem;
  padding: 2rem;
  background: ${palette.gray};

  p {
    line-height: 2rem;
  }

  h1 {
    margin-top: 1.2rem;
    font-weight: bold;
  }

  div {
    margin-top: 2.6rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  span {
    color: #777777;
  }

  b {
    font-weight: 700;
    color: #000000;
  }
`;

export const th = css`
  font-weight: bold;
  text-align: center;
`;

export const table = css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  overflow-y: scroll;
`;

export const items = css`
  height: 100%;
  display: grid;
  grid-template-rows: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
  border-radius: 0.8rem;
`;

export const item = css`
  position: relative;
  display: flex;
  background: ${palette.white};

  &:not(:last-child) {
    &::before {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 0.1rem;
      background: #eeeeee;
    }
  }

  input:not([type='color']) {
    padding: 0.8rem 0;
    text-align: center;
    border-bottom: 0.1rem solid rgba(0, 0, 0, 0.1);
  }

  input:read-only {
    background: #eeeeee;
  }

  select { 
    width: 100%;
    border: 0.1rem solid rgba(0, 0, 0, 0.15);
    border-radius: 0.5rem;
  }
`;

export const activeItem = css`
  color: red;
`;

export const label = css`
  width: ${imageSize};
  aspect-ratio: 1 / 1;
  background: #eeeeee;
  cursor: pointer;
`;

export const bigSizeLabel = css`
  max-width: 52rem;
  width: 100%;
`;

export const alignLeftLabel = css`
  justify-self: flex-start;
`;

export const checkbox = css`
  width: 100%;
  aspect-ratio: 1 / 1;
`;

export const hiddenInput = css`
  display: none;
`;

export const colorInput = css`
  width: ${colorSize};
  height: ${colorSize};
  border-radius: ${colorSize};
  overflow: hidden;
`;

export const alignLeftInput = css`
  text-align: left !important;
`;

export const alignCenterInput = css`
  text-align: center !important;
`;

export const innerButton = css`
  width: 100%;
  padding: 1.2rem 0;
  border-radius: 0.5rem;
  background: #eeeeee;
  text-align: center;
  transition: all 0.15s ease;

  &:hover {
    background: ${palette.gray};
    transform: scale(0.975);
  }
`;

export const innerActiveButton = css`
  background: #008080;
  color: #ffffff;

  &:hover {
    background: #008080;
    opacity: 0.8;
  }
`;

export const linkButton = css`
  padding: 1.2rem 0;
  width: 13.2rem;
  border-radius: 0.5rem;
  background: #eeeeee;
  text-align: center;
  transition: all 0.15s ease;

  &:hover {
    background: #dddddd;
  }
`;
