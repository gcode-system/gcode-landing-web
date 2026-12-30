import { useState } from 'react';
import { useEditorState } from '@tiptap/react';

import { FONT_SIZES } from '@/components/tiptap-extension/font-size-extension';
import { ChevronDownIcon } from '@/components/tiptap-icons/chevron-down-icon';
import { Button, ButtonGroup } from '@/components/tiptap-ui-primitive/button';
import { Card, CardBody } from '@/components/tiptap-ui-primitive/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/tiptap-ui-primitive/dropdown-menu';
import { useTiptapEditor } from '@/hooks/use-tiptap-editor';

export function FontSizeDropdownMenu({ portal = false }: { portal?: boolean }) {
  const { editor } = useTiptapEditor();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      size: (editor?.getAttributes('fontSize').size ?? null) as number | null,
      canSet: !!editor?.isEditable && editor.can().setFontSize(FONT_SIZES[0]),
    }),
  });

  if (!editor) return null;

  const size = state?.size ?? null;
  const canSet = state?.canSet ?? false;

  const applySize = (nextSize: number | null) => {
    const chain = editor.chain().focus();
    if (nextSize === null) chain.unsetFontSize().run();
    else chain.setFontSize(nextSize).run();
  };

  return (
    <DropdownMenu modal open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          data-style="ghost"
          data-active-state={size ? 'on' : 'off'}
          tabIndex={-1}
          disabled={!canSet}
          data-disabled={!canSet}
          aria-label="글자 크기"
          tooltip="글자 크기"
        >
          <span className="tiptap-button-text">
            {size ? `${size}px` : '크기'}
          </span>
          <ChevronDownIcon className="tiptap-button-dropdown-small" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" portal={portal}>
        <Card>
          <CardBody>
            <ButtonGroup>
              {[null, ...FONT_SIZES].map((option) => (
                <DropdownMenuItem
                  key={option ?? 'default'}
                  asChild
                  onSelect={() => applySize(option)}
                >
                  <Button
                    type="button"
                    data-style="ghost"
                    data-active-state={size === option ? 'on' : 'off'}
                    showTooltip={false}
                  >
                    <span className="tiptap-button-text">
                      {option ? `${option}px` : '기본 크기'}
                    </span>
                  </Button>
                </DropdownMenuItem>
              ))}
            </ButtonGroup>
          </CardBody>
        </Card>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
