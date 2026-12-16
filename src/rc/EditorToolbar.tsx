import {useEffect, useRef, type RefObject} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {
  BoldIcon,
  BulletListIcon,
  CodeIcon,
  Heading1Icon,
  Heading2Icon,
  Heading3Icon,
  ItalicIcon,
  LinkIcon,
  OrderedListIcon,
  QuoteIcon,
  RuleIcon,
  StrikethroughIcon,
  UnderlineIcon,
} from './icons';

interface EditorToolbarProps {
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  value: string;
  onChange: (value: string) => void;
}

interface Sel {
  value: string;
  start: number;
  end: number;
}

/**
 * A Word-style formatting strip over the article editor. The body is Markdown,
 * so each control wraps or prefixes the current selection with Markdown (or a
 * little HTML for underline) and keeps the text selected afterwards.
 */
export function EditorToolbar({textareaRef, value, onChange}: EditorToolbarProps) {
  // Selection to restore once the edit has re-rendered the textarea.
  const pending = useRef<[number, number] | null>(null);

  useEffect(() => {
    if (!pending.current) return;
    const el = textareaRef.current;
    if (el) {
      const [start, end] = pending.current;
      el.focus();
      el.setSelectionRange(start, end);
    }
    pending.current = null;
  }, [value, textareaRef]);

  const apply = (fn: (sel: Sel) => {value: string; start: number; end: number}) => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    const next = fn({value, start, end});
    pending.current = [next.start, next.end];
    onChange(next.value);
  };

  // Wrap the selection with the same marker on both sides (bold, italic, code…).
  const wrap = (marker: string) =>
    apply(({value, start, end}) => {
      const selected = value.slice(start, end) || 'text';
      const inner = `${marker}${selected}${marker}`;
      return {
        value: value.slice(0, start) + inner + value.slice(end),
        start: start + marker.length,
        end: start + marker.length + selected.length,
      };
    });

  const wrapTag = (tag: string) =>
    apply(({value, start, end}) => {
      const selected = value.slice(start, end) || 'text';
      const inner = `<${tag}>${selected}</${tag}>`;
      return {
        value: value.slice(0, start) + inner + value.slice(end),
        start: start + tag.length + 2,
        end: start + tag.length + 2 + selected.length,
      };
    });

  // Prefix every line the selection touches (headings, lists, quote), swapping
  // out any block marker already there so toggling does not stack them.
  const prefixLines = (makePrefix: (i: number) => string) =>
    apply(({value, start, end}) => {
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const lineEnd = value.indexOf('\n', end);
      const blockEnd = lineEnd === -1 ? value.length : lineEnd;
      const block = value.slice(lineStart, blockEnd);
      const next = block
        .split('\n')
        .map((line, i) => makePrefix(i) + line.replace(/^(#{1,3}\s|[-*]\s|\d+\.\s|>\s)/, ''))
        .join('\n');
      return {value: value.slice(0, lineStart) + next + value.slice(blockEnd), start: lineStart, end: lineStart + next.length};
    });

  // Drop a block (a horizontal rule) onto its own line.
  const insertBlock = (text: string) =>
    apply(({value, start, end}) => {
      const before = value.slice(0, start);
      const lead = before && !before.endsWith('\n\n') ? (before.endsWith('\n') ? '\n' : '\n\n') : '';
      const chunk = `${lead}${text}\n`;
      const at = start + chunk.length;
      return {value: before + chunk + value.slice(end), start: at, end: at};
    });

  const link = () =>
    apply(({value, start, end}) => {
      const selected = value.slice(start, end) || 'link text';
      const inner = `[${selected}](https://)`;
      const urlPos = start + 1 + selected.length + 2; // past "[selected]("
      return {value: value.slice(0, start) + inner + value.slice(end), start: urlPos, end: urlPos + 'https://'.length};
    });

  const btn = (key: string, label: string, icon: typeof BoldIcon, onClick: () => void) => (
    <Button key={key} label={label} isIconOnly variant="ghost" size="sm" icon={<Icon icon={icon} />} tooltip={label} onClick={onClick} />
  );

  return (
    <HStack gap={3} wrap="wrap" vAlign="center">
      <HStack gap={0.5} vAlign="center">
        {btn('b', 'Bold', BoldIcon, () => wrap('**'))}
        {btn('i', 'Italic', ItalicIcon, () => wrap('*'))}
        {btn('u', 'Underline', UnderlineIcon, () => wrapTag('u'))}
        {btn('s', 'Strikethrough', StrikethroughIcon, () => wrap('~~'))}
      </HStack>
      <HStack gap={0.5} vAlign="center">
        {btn('h1', 'Heading 1', Heading1Icon, () => prefixLines(() => '# '))}
        {btn('h2', 'Heading 2', Heading2Icon, () => prefixLines(() => '## '))}
        {btn('h3', 'Heading 3', Heading3Icon, () => prefixLines(() => '### '))}
      </HStack>
      <HStack gap={0.5} vAlign="center">
        {btn('ul', 'Bulleted list', BulletListIcon, () => prefixLines(() => '- '))}
        {btn('ol', 'Numbered list', OrderedListIcon, () => prefixLines((i) => `${i + 1}. `))}
        {btn('quote', 'Quote', QuoteIcon, () => prefixLines(() => '> '))}
        {btn('code', 'Inline code', CodeIcon, () => wrap('`'))}
      </HStack>
      <HStack gap={0.5} vAlign="center">
        {btn('hr', 'Divider', RuleIcon, () => insertBlock('---'))}
        {btn('link', 'Link', LinkIcon, link)}
      </HStack>
    </HStack>
  );
}
