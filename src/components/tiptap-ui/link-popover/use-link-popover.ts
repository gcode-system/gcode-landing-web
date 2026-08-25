import { useCallback, useEffect, useState } from 'react';
import type { Editor } from '@tiptap/react';
import { NodeSelection } from '@tiptap/pm/state';

// --- Hooks ---
import { useTiptapEditor } from '@/hooks/use-tiptap-editor';

// --- Icons ---
import { LinkIcon } from '@/components/tiptap-icons/link-icon';

// --- Lib ---
import { isMarkInSchema, sanitizeUrl } from '@/lib/tiptap-utils';

/**
 * Configuration for the link popover functionality
 */
export interface UseLinkPopoverConfig {
  /**
   * The Tiptap editor instance.
   */
  editor?: Editor | null;
  /**
   * Whether to hide the link popover when not available.
   * @default false
   */
  hideWhenUnavailable?: boolean;
  /**
   * Callback function called when the link is set.
   */
  onSetLink?: () => void;
}

/**
 * Configuration for the link handler functionality
 */
export interface LinkHandlerProps {
  /**
   * The Tiptap editor instance.
   */
  editor: Editor | null;
  /**
   * Callback function called when the link is set.
   */
  onSetLink?: () => void;
}

const getSelectedImageLinkMark = (editor: Editor | null) => {
  if (!editor) return null;

  const { selection } = editor.state;

  if (!(selection instanceof NodeSelection)) return null;
  if (selection.node.type.name !== 'image') return null;

  return (
    selection.node.marks.find((mark) => mark.type.name === 'link') ?? null
  );
};

const getCurrentLinkHref = (editor: Editor | null): string => {
  if (!editor) return '';

  const imageLinkMark = getSelectedImageLinkMark(editor);
  if (imageLinkMark) {
    return String(imageLinkMark.attrs.href ?? '');
  }

  const { href } = editor.getAttributes('link');
  return href || '';
};

/**
 * Checks if a link can be set in the current editor state
 */
export function canSetLink(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;

  const { selection } = editor.state;

  // An image NodeSelection can receive the same link mark as selected text.
  if (
    selection instanceof NodeSelection &&
    selection.node.type.name === 'image'
  ) {
    return isMarkInSchema('link', editor);
  }

  return editor.can().setMark('link');
}

/**
 * Checks if a link is currently active in the editor
 */
export function isLinkActive(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false;

  if (getSelectedImageLinkMark(editor)) {
    return true;
  }

  return editor.isActive('link');
}

/**
 * Determines if the link button should be shown
 */
export function shouldShowLinkButton(props: {
  editor: Editor | null;
  hideWhenUnavailable: boolean;
}): boolean {
  const { editor, hideWhenUnavailable } = props;

  const linkInSchema = isMarkInSchema('link', editor);

  if (!linkInSchema || !editor) {
    return false;
  }

  if (hideWhenUnavailable && !editor.isActive('code')) {
    return canSetLink(editor);
  }

  return true;
}

/**
 * Custom hook for handling link operations in a Tiptap editor
 */
export function useLinkHandler(props: LinkHandlerProps) {
  const { editor, onSetLink } = props;
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!editor) return;

    const href = getCurrentLinkHref(editor);

    if (isLinkActive(editor) && url === null) {
      setUrl(href);
    }
  }, [editor, url]);

  useEffect(() => {
    if (!editor) return;

    const updateLinkState = () => {
      setUrl(getCurrentLinkHref(editor));
    };

    editor.on('selectionUpdate', updateLinkState);
    editor.on('transaction', updateLinkState);

    return () => {
      editor.off('selectionUpdate', updateLinkState);
      editor.off('transaction', updateLinkState);
    };
  }, [editor]);

  const setLink = useCallback(() => {
    if (!url || !editor) return;

    const { selection } = editor.state;
    const isImageNodeSelection =
      selection instanceof NodeSelection && selection.node.type.name === 'image';

    let chain = editor.chain().focus();

    // extendMarkRange is useful for text links, but the image itself is the range
    // when a NodeSelection is active.
    if (!isImageNodeSelection) {
      chain = chain.extendMarkRange('link');
    }

    chain = chain.setLink({ href: url });

    if (selection.empty && !isImageNodeSelection) {
      chain = chain.insertContent({ type: 'text', text: url });
    }

    chain.run();

    setUrl(null);
    onSetLink?.();
  }, [editor, onSetLink, url]);

  const removeLink = useCallback(() => {
    if (!editor) return;

    const { selection } = editor.state;
    const isImageNodeSelection =
      selection instanceof NodeSelection && selection.node.type.name === 'image';

    let chain = editor.chain().focus();

    if (!isImageNodeSelection) {
      chain = chain.extendMarkRange('link');
    }

    chain
      .unsetLink()
      .setMeta('preventAutolink', true)
      .run();

    setUrl('');
  }, [editor]);

  const openLink = useCallback(
    (target: string = '_blank', features: string = 'noopener,noreferrer') => {
      if (!url) return;

      const safeUrl = sanitizeUrl(url, window.location.href);
      if (safeUrl !== '#') {
        window.open(safeUrl, target, features);
      }
    },
    [url],
  );

  return {
    url: url || '',
    setUrl,
    setLink,
    removeLink,
    openLink,
  };
}

/**
 * Custom hook for link popover state management
 */
export function useLinkState(props: {
  editor: Editor | null;
  hideWhenUnavailable: boolean;
}) {
  const { editor, hideWhenUnavailable = false } = props;

  const canSet = canSetLink(editor);
  const isActive = isLinkActive(editor);

  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!editor) return;

    const handleSelectionUpdate = () => {
      setIsVisible(
        shouldShowLinkButton({
          editor,
          hideWhenUnavailable,
        }),
      );
    };

    handleSelectionUpdate();

    editor.on('selectionUpdate', handleSelectionUpdate);

    return () => {
      editor.off('selectionUpdate', handleSelectionUpdate);
    };
  }, [editor, hideWhenUnavailable]);

  return {
    isVisible,
    canSet,
    isActive,
  };
}

/**
 * Main hook that provides link popover functionality for Tiptap editor
 */
export function useLinkPopover(config?: UseLinkPopoverConfig) {
  const {
    editor: providedEditor,
    hideWhenUnavailable = false,
    onSetLink,
  } = config || {};

  const { editor } = useTiptapEditor(providedEditor);

  const { isVisible, canSet, isActive } = useLinkState({
    editor,
    hideWhenUnavailable,
  });

  const linkHandler = useLinkHandler({
    editor,
    onSetLink,
  });

  return {
    isVisible,
    canSet,
    isActive,
    label: 'Link',
    Icon: LinkIcon,
    ...linkHandler,
  };
}
