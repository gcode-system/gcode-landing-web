import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';

export const helpText = css`
  margin: 0;
  font-size: 1.4rem;
  color: #717784;
`;

export const editorLayout = css`
  flex: 1;
  min-height: 0;
  margin-top: 2.4rem;
  padding: 0 2rem 2rem;
  display: grid;
  grid-template-columns: minmax(28rem, 0.72fr) minmax(48rem, 1.28fr);
  gap: 2.4rem;
  align-items: start;

  @media ${breakPoints.lgDown} {
    grid-template-columns: 1fr;
  }
`;

export const imagePanel = css`
  min-width: 0;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  border: 1px solid #e6e9ef;
  border-radius: 1rem;
  background: #ffffff;
`;

export const imagePanelHeader = css`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.2rem;

  strong {
    display: block;
    font-size: 1.4rem;
    font-weight: 700;
    color: #2d3139;
  }

  p {
    margin-top: 0.5rem;
    font-size: 1.2rem;
    line-height: 1.5;
    color: #9096a1;
    word-break: keep-all;
  }
`;

export const imageInput = css`
  flex: none;
  padding: 0.9rem 1.2rem;
  border-radius: 0.6rem;
  background: #f1f4ff;
  color: #2d5af0;
  font-size: 1.3rem;
  font-weight: 600;
  cursor: pointer;
`;

export const imagePreview = (variant: 'portrait' | 'landscape') => css`
  position: relative;
  width: 100%;
  ${variant === 'portrait'
    ? 'aspect-ratio: 9 / 16; max-height: 66rem;'
    : 'aspect-ratio: 16 / 9;'}
  overflow: hidden;
  border-radius: 0.8rem;
  background: #f4f5f7;

  img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
  }
`;

export const imagePreviewEmpty = (variant: 'portrait' | 'landscape') => css`
  width: 100%;
  ${variant === 'portrait'
    ? 'aspect-ratio: 9 / 16; max-height: 66rem;'
    : 'aspect-ratio: 16 / 9;'}
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed #d6dbe5;
  border-radius: 0.8rem;
  background: #f8f9fb;
  color: #9aa1ad;
  font-size: 1.3rem;
  text-align: center;
`;

export const mobileImageSection = css`
  padding-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  border-top: 1px solid #eef0f3;
`;

export const imageGuide = css`
  margin: 0;
  font-size: 1.2rem;
  line-height: 1.5;
  color: #717784;
`;

export const contentPanel = css`
  min-width: 0;
  padding: 2rem;
  border: 1px solid #e6e9ef;
  border-radius: 1rem;
  background: #ffffff;
`;

export const field = css`
  margin-bottom: 1.6rem;
`;

export const sectionLabel = css`
  display: block;
  font-size: 1.4rem;
  font-weight: 700;
  color: #2d3139;
`;

export const editorDescription = css`
  margin-top: 0.5rem;
  font-size: 1.2rem;
  line-height: 1.5;
  color: #9096a1;
`;

export const editorArea = css`
  height: min(76rem, calc(100vh - 25rem));
  min-height: 56rem;

  .simple-editor-wrapper {
    height: 100%;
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
