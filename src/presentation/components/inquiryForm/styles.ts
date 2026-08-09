import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const content = css`
  display: flex;
  flex-direction: column;
  gap: 4rem;

  @media ${breakPoints.lgDown} {
    gap: 2.6rem;
  }
`;

export const optionsSection = css`
  margin-top: 2rem;
  padding-top: 3.2rem;
  // border-top: 0.1rem solid #e7e7e7;

  @media ${breakPoints.lgDown} {
    margin-top: 0;
    padding-top: 4rem;
  }
`;

export const optionsTitle = css`
  margin-bottom: 2.4rem;
  font-weight: 700;
  font-size: max(2.6rem, 2.1vw);
  line-height: 130%;

  @media ${breakPoints.lgDown} {
    margin-bottom: 1.8rem;
  }
`;

export const options = css`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const option = css`
  position: relative;
  cursor: pointer;

  input {
    position: absolute;
    width: 0.1rem;
    height: 0.1rem;
    opacity: 0;
    pointer-events: none;
  }

  span {
    min-width: 11rem;
    padding: 1.2rem 1.8rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 0.1rem solid #dddddd;
    border-radius: 999rem;
    font-weight: 500;
    font-size: max(1.5rem, 1vw);
    transition: all 0.15s ease;
  }

  input:checked + span {
    border-color: #2d5af0;
    background: #2d5af0;
    color: #ffffff;
  }

  &:hover span {
    border-color: #2d5af0;
  }
`;

export const row = css`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  label {
    font-size: max(1.6rem, 1.1vw);
  }

  input,
  textarea {
    padding: 1.5rem 2.3rem;
    font-weight: 600;
    font-size: max(1.6rem, 1.1vw);
    border: 0.1rem solid #000000;
    border-radius: 0.5rem;

    &::placeholder {
      font-weight: 400;
    }
  }

  textarea {
    min-height: 26rem;
    line-height: 165%;
  }

  @media ${breakPoints.lgDown} {
    input,
    textarea {
      padding: 1.3rem;
    }

    textarea {
      min-height: 34rem;
    }
  }
`;

export const submit = css`
  padding: 1.6rem 2.3rem;
  border-radius: 0.5rem;
  background: #2d5af0;
  transition: all 0.15s ease;

  span {
    display: inline-block;
    font-size: max(1.6rem, 1.1vw);
    color: #ffffff;
  }

  &:disabled {
    background: #dddddd;
    cursor: not-allowed;
  }

  &:not(:disabled):hover {
    transform: scale(0.992);
    opacity: 0.75;
  }

  @media ${breakPoints.lgDown} {
    padding: 1.7rem;
  }
`;
