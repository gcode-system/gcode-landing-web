import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  width: 100%;

  h1 {
    margin-bottom: 4rem;
    font-weight: 600;
    line-height: 170%;
    font-size: min(max(2.4rem, 2vw), 3.6rem);
  }

  h2 {
    margin: 3.6rem 0 2rem;
    font-weight: 500;
    line-height: 170%;
    font-size: min(max(1.8rem, 1.4vw), 2.2rem);
  }

  h3 {
    margin: 2rem 0;
    font-weight: 400;
    line-height: 170%;
    font-size: min(max(1.8rem, 1.4vw), 2.2rem);
  }

  p {
    margin-top: 0.8rem;
    line-height: 170%;
    font-size: min(max(1.4rem, 1.4vw), 1.6rem);
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 0.8rem;
    line-height: 170%;
    font-size: min(max(1.2rem, 1.2vw), 1.6rem);

    th,
    td {
      padding: 1.2rem;
      border: 0.1rem solid #ddd;
      text-align: left;
    }

    th {
      background-color: #f2f2f2;
    }

    tr:nth-child(even) {
      background-color: #f9f9f9;
    }
  }

  @media ${breakPoints.lgDown} {
    h1 {
      margin-bottom: 0.8rem;
    }

    h2 {
      margin: 2.8rem 0 1.6rem;
    }

    h3 {
      margin: 1.2rem 0;
    }

    p {
      margin-top: 0.4rem;
    }
  }
`;
