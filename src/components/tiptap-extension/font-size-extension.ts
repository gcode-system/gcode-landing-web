import { Mark, mergeAttributes } from '@tiptap/core';

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    fontSize: {
      setFontSize: (size: number) => ReturnType;
      unsetFontSize: () => ReturnType;
    };
  }
}

export const FONT_SIZES = [12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48];

/**
 * 글자 크기를 인라인 스타일로 저장해서 공개 화면에도 같은 크기로 보이게 한다.
 * data-font-size가 있는 span만 읽으므로 외부에서 붙여넣은 글의 크기는 가져오지 않는다.
 */
export const FontSize = Mark.create({
  name: 'fontSize',

  addAttributes() {
    return {
      size: {
        default: null,
        parseHTML: (element) => Number(element.getAttribute('data-font-size')),
        renderHTML: ({ size }) =>
          size
            ? { 'data-font-size': size, style: `font-size: ${size}px` }
            : {},
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'span[data-font-size]',
        getAttrs: (element) =>
          FONT_SIZES.includes(Number(element.getAttribute('data-font-size')))
            ? null
            : false,
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes), 0];
  },

  addCommands() {
    return {
      setFontSize:
        (size) =>
        ({ commands }) =>
          commands.setMark(this.name, { size }),
      unsetFontSize:
        () =>
        ({ commands }) =>
          commands.unsetMark(this.name),
    };
  },
});
