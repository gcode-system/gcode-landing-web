import { css } from '@emotion/react';
import { palette } from '@presentation/assets/styles/palette';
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
`;

export const sidebar = css`
  position: fixed;
  top: 0;
  left: 0;
  width: ${sidebarWidth};
  height: 100vh;
  height: calc(var(--vh, 1vh) * 100);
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

export const items = css`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-y: scroll;

  li {
  }

  a {
    padding: 1.2rem 0;
    display: inline-block;
    width: 100%;

    &:hover {
      opacity: 0.5;
    }
  }
`;

export const activeItem = css`
  font-weight: 500;
  color: #2d5af0;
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
  margin-bottom: 2.8rem;
`;

export const inner = css`
  flex: 1;
  overflow: scroll;
`;
