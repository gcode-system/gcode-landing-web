import { Image } from '@tiptap/extension-image';
import { ReactNodeViewRenderer } from '@tiptap/react';

import { EditorImageNodeView } from './editor-image-node-view';

/**
 * Image extension used only inside the editor.
 *
 * The React NodeView adds editor-only affordances (selection outline,
 * URL badge, and a context menu), while Image's original renderHTML keeps
 * the saved HTML compatible with the existing <img> output.
 */
export const EditorImage = Image.extend({
  addNodeView() {
    return ReactNodeViewRenderer(EditorImageNodeView);
  },
});

export default EditorImage;
