import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const container = css`
  margin-top: 0.2rem;
  margin-bottom: 1.2rem;
  padding: 1.8rem 2.2rem;
  border-radius: 0.5rem;
  background: #f5f5f5;
  font-size: max(1.6rem, 1.1vw);

  @media ${breakPoints.lgDown} {
    margin-top: 0;
    padding: 1.6rem 1.6rem;
  }
`;
