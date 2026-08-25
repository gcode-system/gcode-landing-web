'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { NodeViewProps } from '@tiptap/react';
import { NodeViewWrapper } from '@tiptap/react';
import { NodeSelection } from '@tiptap/pm/state';

import { ExternalLinkIcon } from '@/components/tiptap-icons/external-link-icon';
import { LinkIcon } from '@/components/tiptap-icons/link-icon';
import { TrashIcon } from '@/components/tiptap-icons/trash-icon';
import { sanitizeUrl } from '@/lib/tiptap-utils';

type MenuPosition = {
  left: number;
  top: number;
};

const MENU_WIDTH = 352;
const MENU_ESTIMATED_HEIGHT = 300;
const MENU_VIEWPORT_GAP = 12;

const clampMenuPosition = (left: number, top: number): MenuPosition => {
  if (typeof window === 'undefined') {
    return { left, top };
  }

  return {
    left: Math.max(
      MENU_VIEWPORT_GAP,
      Math.min(left, window.innerWidth - MENU_WIDTH - MENU_VIEWPORT_GAP),
    ),
    top: Math.max(
      MENU_VIEWPORT_GAP,
      Math.min(
        top,
        window.innerHeight - MENU_ESTIMATED_HEIGHT - MENU_VIEWPORT_GAP,
      ),
    ),
  };
};

const getDisplayUrl = (href: string) => {
  if (!href) return '';

  try {
    const url = new URL(href, window.location.href);
    const value = `${url.host}${url.pathname}${url.search}${url.hash}`;
    return value.length > 46 ? `${value.slice(0, 43)}...` : value;
  } catch {
    return href.length > 46 ? `${href.slice(0, 43)}...` : href;
  }
};

export function EditorImageNodeView({
  editor,
  node,
  getPos,
  selected,
}: NodeViewProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRangeSelected, setIsRangeSelected] = useState(false);
  const [menuPosition, setMenuPosition] = useState<MenuPosition>({
    left: MENU_VIEWPORT_GAP,
    top: MENU_VIEWPORT_GAP,
  });
  const [draftUrl, setDraftUrl] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const mediaRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const linkMark = useMemo(
    () => node.marks.find((mark) => mark.type.name === 'link'),
    [node.marks],
  );

  const href = String(linkMark?.attrs.href ?? '');
  const displayUrl = useMemo(() => getDisplayUrl(href), [href]);
  const isImageSelected = selected || isRangeSelected;

  const getImagePosition = useCallback(() => {
    const pos = getPos();
    return typeof pos === 'number' ? pos : null;
  }, [getPos]);

  const selectImage = useCallback(() => {
    const pos = getImagePosition();
    if (pos === null) return;

    const { state, view } = editor;
    view.dispatch(
      state.tr.setSelection(NodeSelection.create(state.doc, pos)),
    );
  }, [editor, getImagePosition]);

  const openMenu = useCallback(
    (position?: MenuPosition) => {
      selectImage();
      setDraftUrl(href);
      setErrorMessage('');

      if (position) {
        setMenuPosition(clampMenuPosition(position.left, position.top));
      } else if (mediaRef.current) {
        const rect = mediaRef.current.getBoundingClientRect();
        setMenuPosition(
          clampMenuPosition(rect.right - MENU_WIDTH, rect.bottom + 8),
        );
      }

      setIsMenuOpen(true);
    },
    [href, selectImage],
  );

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    setErrorMessage('');
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as globalThis.Node)
      ) {
        closeMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
        editor.commands.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeMenu, editor, isMenuOpen]);

  useEffect(() => {
    const updateRangeSelection = () => {
      const pos = getImagePosition();
      if (pos === null) {
        setIsRangeSelected(false);
        return;
      }

      const currentNode = editor.state.doc.nodeAt(pos);
      if (!currentNode || currentNode.type.name !== 'image') {
        setIsRangeSelected(false);
        return;
      }

      const { selection } = editor.state;
      setIsRangeSelected(
        !selection.empty &&
          selection.from < pos + currentNode.nodeSize &&
          selection.to > pos,
      );
    };

    updateRangeSelection();
    editor.on('selectionUpdate', updateRangeSelection);
    editor.on('transaction', updateRangeSelection);

    return () => {
      editor.off('selectionUpdate', updateRangeSelection);
      editor.off('transaction', updateRangeSelection);
    };
  }, [editor, getImagePosition]);

  useEffect(() => {
    if (!selected || isMenuOpen) return;

    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openMenu();
      }
    };

    document.addEventListener('keydown', handleShortcut);
    return () => document.removeEventListener('keydown', handleShortcut);
  }, [isMenuOpen, openMenu, selected]);

  useEffect(() => {
    if (isMenuOpen) {
      setDraftUrl(href);
    }
  }, [href, isMenuOpen]);

  const applyLink = useCallback(() => {
    const value = draftUrl.trim();
    const pos = getImagePosition();
    const linkType = editor.schema.marks.link;

    if (!value || pos === null || !linkType) return;

    const safeUrl = sanitizeUrl(value, window.location.href);
    if (safeUrl === '#') {
      setErrorMessage('올바른 URL을 입력해주세요.');
      return;
    }

    const currentNode = editor.state.doc.nodeAt(pos);
    if (!currentNode || currentNode.type.name !== 'image') return;

    const tr = editor.state.tr;
    tr.removeMark(pos, pos + currentNode.nodeSize, linkType);
    tr.addMark(
      pos,
      pos + currentNode.nodeSize,
      linkType.create({ href: value }),
    );
    tr.setSelection(NodeSelection.create(tr.doc, pos));

    editor.view.dispatch(tr);
    editor.view.focus();
    closeMenu();
  }, [closeMenu, draftUrl, editor, getImagePosition]);

  const removeLink = useCallback(() => {
    const pos = getImagePosition();
    const linkType = editor.schema.marks.link;

    if (pos === null || !linkType) return;

    const currentNode = editor.state.doc.nodeAt(pos);
    if (!currentNode || currentNode.type.name !== 'image') return;

    const tr = editor.state.tr;
    tr.removeMark(pos, pos + currentNode.nodeSize, linkType);
    tr.setSelection(NodeSelection.create(tr.doc, pos));

    editor.view.dispatch(tr);
    editor.view.focus();
    closeMenu();
  }, [closeMenu, editor, getImagePosition]);

  const openLink = useCallback(() => {
    if (!href) return;

    const safeUrl = sanitizeUrl(href, window.location.href);
    if (safeUrl !== '#') {
      window.open(safeUrl, '_blank', 'noopener,noreferrer');
    }
  }, [href]);

  const copyLink = useCallback(async () => {
    if (!href) return;

    try {
      await navigator.clipboard.writeText(href);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = href;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
  }, [href]);

  const contextMenu =
    isMenuOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={menuRef}
            className="tiptap-editor-image__menu"
            role="dialog"
            aria-label="이미지 링크 편집"
            style={{ left: menuPosition.left, top: menuPosition.top }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="tiptap-editor-image__menu-title">
              <LinkIcon className="tiptap-editor-image__menu-title-icon" />
              <span>이미지 링크</span>
              <span className="tiptap-editor-image__menu-shortcut">⌘/Ctrl K</span>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                applyLink();
              }}
            >
              <input
                ref={inputRef}
                type="url"
                value={draftUrl}
                placeholder="https://example.com"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                onChange={(event) => {
                  setDraftUrl(event.target.value);
                  setErrorMessage('');
                }}
              />

              {errorMessage && (
                <p className="tiptap-editor-image__menu-error">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                className="tiptap-editor-image__menu-primary"
                disabled={!draftUrl.trim()}
              >
                {href ? 'URL 수정' : 'URL 삽입'}
              </button>
            </form>

            {href && (
              <div className="tiptap-editor-image__menu-actions">
                <button type="button" onClick={openLink}>
                  <ExternalLinkIcon />
                  <span>새 탭에서 열기</span>
                </button>
                <button type="button" onClick={copyLink}>
                  <span
                    className="tiptap-editor-image__copy-icon"
                    aria-hidden
                  >
                    ⧉
                  </span>
                  <span>URL 복사</span>
                </button>
                <button
                  type="button"
                  className="is-danger"
                  onClick={removeLink}
                >
                  <TrashIcon />
                  <span>링크 제거</span>
                </button>
              </div>
            )}
          </div>,
          document.body,
        )
      : null;

  return (
    <NodeViewWrapper
      as="span"
      className={`tiptap-editor-image${
        isImageSelected ? ' is-selected' : ''
      }${href ? ' has-link' : ''}`}
      contentEditable={false}
      onContextMenu={(event: React.MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();
        openMenu({ left: event.clientX, top: event.clientY });
      }}
    >
      <span ref={mediaRef} className="tiptap-editor-image__media">
        <img
          src={String(node.attrs.src ?? '')}
          alt={String(node.attrs.alt ?? '')}
          title={node.attrs.title ? String(node.attrs.title) : undefined}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            selectImage();
            editor.view.focus();
          }}
        />

        {(href || isImageSelected) && (
          <span
            role="button"
            tabIndex={0}
            className={`tiptap-editor-image__link-badge${
              href ? '' : ' is-empty'
            }${isImageSelected ? ' is-selected' : ''}`}
            aria-label={href ? '이미지 URL 수정' : '이미지 URL 삽입'}
            title={
              href
                ? `${href}\n클릭하여 URL 수정`
                : '클릭하여 이미지 URL 삽입'
            }
            onMouseDown={(event) => event.preventDefault()}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              openMenu();
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openMenu();
              }
            }}
          >
            <LinkIcon className="tiptap-editor-image__badge-icon" />
            <span>{href ? displayUrl : 'URL 삽입'}</span>
          </span>
        )}
      </span>

      {contextMenu}
    </NodeViewWrapper>
  );
}
