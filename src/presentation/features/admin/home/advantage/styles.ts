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

export const editorGrid = css`
  flex: 1;
  min-height: 0;
  margin-top: 2rem;
  padding: 0 2rem 2rem;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;
  align-items: start;

  @media ${breakPoints.lgDown} {
    grid-template-columns: 1fr;
  }
`;

export const editorPanel = css`
  min-width: 0;
  padding: 2rem;
  border: 1px solid #e6e9ef;
  border-radius: 1rem;
  background: #ffffff;
`;

export const editorHeader = css`
  margin-bottom: 1.6rem;

  strong {
    display: block;
    font-size: 1.5rem;
    font-weight: 700;
    color: #2d3139;
  }
`;

export const editorDescription = css`
  margin-top: 0.5rem;
  font-size: 1.2rem;
  line-height: 1.5;
  color: #9096a1;
`;

export const editorArea = css`
  height: min(76rem, calc(100vh - 27rem));
  min-height: 56rem;

  .simple-editor-wrapper {
    height: 100%;
  }

  /*
   * 2컬럼 에디터에서는 툴바 폭이 좁아지므로 버튼을 압축하지 않는다.
   * 공간이 부족하면 기존 toolbar의 overflow-x로 가로 스크롤한다.
   */
  .tiptap-toolbar {
    flex-wrap: nowrap;
    justify-content: flex-start;
  }

  .tiptap-toolbar-group,
  .tiptap-toolbar .tiptap-button {
    flex: 0 0 auto;
  }

  .tiptap-toolbar .tiptap-button-text {
    flex-grow: 0;
    white-space: nowrap;
  }

  .simple-editor-content {
    max-width: none;
  }

  .simple-editor-content .tiptap.ProseMirror.simple-editor {
    min-height: calc(100% - 4.4rem);
    padding: 3rem;
  }

  @media ${breakPoints.lgDown} {
    height: 70rem;
    min-height: 0;
  }
`;
