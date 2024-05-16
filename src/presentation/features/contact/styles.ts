import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css``;

export const content = css`
  display: flex;
  flex-direction: column;
  gap: 4rem;

  @media ${breakPoints.lgDown} {
    gap: 2.6rem;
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
    border: 0.1rem solid #e4e4e4;
    border-radius: 0.5rem;

    &::placeholder {
      font-weight: 400;
    }
  }

  textarea {
    line-height: 165%;
  }

  @media ${breakPoints.lgDown} {
    input,
    textarea {
      padding: 1.3rem;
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
  }

  &:hover {
    transform: scale(0.992);
    opacity: 0.75;
  }

  @media ${breakPoints.lgDown} {
    padding: 1.7rem;
  }
`;
