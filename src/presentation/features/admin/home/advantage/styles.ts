import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const helpText = css`
  margin: 0;
  align-self: center;
  font-size: 1.4rem;
  line-height: 1.6;
  color: #717784;
  word-break: keep-all;
`;

export const editorArea = css`
  flex: 1;
  min-height: 0;
  margin-top: 2rem;
  padding: 0 2rem 2rem;

  .simple-editor-wrapper {
    height: 100%;
    min-height: 64rem;
  }

  .simple-editor-content {
    max-width: none;
  }

  .simple-editor-content .tiptap.ProseMirror.simple-editor {
    min-height: calc(100% - 4.4rem);
    padding: 3rem;
  }

  @media ${breakPoints.lgDown} {
    .simple-editor-wrapper {
      min-height: 70rem;
    }
  }
`;
