import { css } from '@emotion/react';
import { palette } from '@presentation/assets/styles/palette';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { commonPadding } from '@presentation/assets/styles/variables';

const sidebarWidth = '28rem';

export const container = css``;

export const layout = css`
  position: relative;
  width: 100vw;
  display: flex;

  > section {
    height: 100vh;
    padding: ${commonPadding};
  }

  @media ${breakPoints.lgDown} {
    display: none;
  }
`;

export const sidebar = css`
  position: fixed;
  top: 0;
  left: 0;
  width: ${sidebarWidth};
  height: 100vh;
  display: flex;
  flex-direction: column;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 0.1rem;
    height: 100%;
    background: ${palette.gray};
  }
`;

export const logo = css`
  margin-top: 1.2rem;
  margin-bottom: 1.2rem;
  text-align: center;

  img {
    position: relative;
    left: -3.4%;
    width: 60%;
  }

  @media ${breakPoints.lgDown} {
    margin-top: 0.6rem;
    margin-bottom: 0.6rem;

    img {
      left: -5%;
      width: 50%;
    }
  }
`;

export const groups = css`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-y: scroll;
`;

export const group = css`
  margin-top: 4.4rem;

  @media ${breakPoints.lgDown} {
    margin-top: 3.6rem;
  }
`;

export const activeItem = css`
  font-weight: 600;
  color: #2d5af0;
`;

export const groupTitle = css`
  font-size: max(1.5rem, 0.6vw);
  opacity: 0.75;
`;

export const items = css`
  margin-top: 1.2rem;

  @media ${breakPoints.lgDown} {
    margin-top: 1rem;
  }
`;

export const link = css`
  padding: 1.5rem 0;
  display: inline-block;
  font-size: max(1.6rem, 0.7vw);
  width: 100%;
  transition: all 0.15s ease;

  &:hover {
    font-weight: 600;
    color: #2d5af0;
  }

  @media ${breakPoints.lgDown} {
    padding: 1.2rem 0;
  }
`;

export const logout = css`
  margin-top: ${commonPadding};
  height: 4.8rem;
  background: #2d5af0;
  font-size: max(1.5rem, 0.6vw);
  border-radius: 0.5rem;
  color: #ffffff;
`;

export const content = css`
  margin-left: ${sidebarWidth};
  flex: 1;
  width: calc(100% - ${sidebarWidth});
  display: flex;
  flex-direction: column;
  background: #f7f7f7;
`;

export const title = css`
  margin-top: 1.4rem;
  margin-bottom: 3.6rem;
  font-weight: 500;
  font-size: max(2rem, 1.2vw);
`;

export const inner = css`
  flex: 1;
  overflow: scroll;
`;
