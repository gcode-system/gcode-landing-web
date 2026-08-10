import { css } from '@emotion/react';

export const container = css`
  padding-bottom: 4rem;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  font-size: 1.5rem;
`;

export const header = css`
  padding: 2rem 2.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  border-radius: 0.8rem;
  background: #ffffff;

  section {
    display: flex;
    align-items: center;
    gap: 1.2rem;
  }

  a {
    width: 4rem;
    height: 4rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 0.1rem solid #dddddd;
    border-radius: 0.5rem;
    background: #ffffff;
  }

  h1 {
    font-weight: 700;
    font-size: 2rem;
  }
`;

export const card = css`
  padding: 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  border-radius: 0.8rem;
  background: #ffffff;
`;

export const cardHeader = css`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 2rem;

  h2 {
    font-weight: 700;
    font-size: 2rem;
  }
`;

export const description = css`
  margin-top: 0.8rem;
  color: #777777;
  line-height: 150%;
`;

export const addButton = css`
  flex: 0 0 auto;
  padding: 1rem 1.4rem;
  border-radius: 0.5rem;
  background: #1d1051;
  color: #ffffff;
`;

export const formRow = css`
  display: grid;
  grid-template-columns: 14rem minmax(0, 1fr);
  align-items: center;
  gap: 1.2rem;

  > label {
    font-weight: 600;
  }

  > input {
    padding: 1.1rem 1.2rem;
    border: 0.1rem solid #dddddd;
    border-radius: 0.5rem;
  }
`;

export const items = css`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`;

export const item = css`
  padding: 1.6rem;
  display: grid;
  grid-template-columns: 7rem minmax(0, 1fr) 7rem;
  align-items: flex-start;
  gap: 1.6rem;
  border: 0.1rem solid #eeeeee;
  border-radius: 0.6rem;
  background: #fafafa;
`;

export const itemOrder = css`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;

  label {
    font-weight: 600;
    font-size: 1.3rem;
  }

  input {
    width: 100%;
    padding: 1rem 0.6rem;
    border: 0.1rem solid #dddddd;
    border-radius: 0.5rem;
    text-align: center;
  }
`;

export const itemContent = css`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`;

export const field = css`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;

  label {
    font-weight: 600;
    font-size: 1.3rem;
  }

  input,
  textarea {
    width: 100%;
    padding: 1rem 1.2rem;
    border: 0.1rem solid #dddddd;
    border-radius: 0.5rem;
    line-height: 150%;
    resize: vertical;
  }
`;

export const deleteButton = css`
  width: 7rem;
  padding: 1rem 0;
  border-radius: 0.5rem;
  background: #583471;
  color: #ffffff;
`;

export const toggleOptions = css`
  display: flex;
  align-items: center;
  gap: 1.8rem;
`;

export const toggleOption = css`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  cursor: pointer;

  input[type='radio'] {
    width: 1.7rem;
    height: 1.7rem;
    accent-color: #2d5af0;
    cursor: pointer;
  }
`;

export const saveBar = css`
  position: sticky;
  bottom: 0;
  padding: 1.6rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  border: 0.1rem solid #dddddd;
  border-radius: 0.8rem;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(0.6rem);

  b {
    font-weight: 700;
  }
`;

export const saveButton = css`
  width: 12rem;
  min-height: 4.4rem;
  border-radius: 0.5rem;
  background: #008080;
  color: #ffffff;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

export const multiSelect = css`
  width: 100%;
  min-height: 16rem;
  padding: 0.8rem;
  border: 0.1rem solid #dddddd;
  border-radius: 0.5rem;
  background: #ffffff;
  line-height: 150%;

  option {
    padding: 0.9rem 1rem;
    border-radius: 0.4rem;
  }

  &:disabled {
    background: #f5f5f5;
    color: #999999;
    cursor: not-allowed;
  }
`;

export const selectedInfo = css`
  padding: 1.4rem 1.6rem;
  border-radius: 0.5rem;
  background: #f5f7ff;
  color: #333333;
  line-height: 160%;

  b {
    font-weight: 700;
  }
`;
