import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {InputGroup} from '@astryxdesign/core/InputGroup';
import {Icon} from '@astryxdesign/core/Icon';
import {PlusIcon} from './icons';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Token} from '@astryxdesign/core/Token';
import {VStack} from '@astryxdesign/core/VStack';

export interface KeywordInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  max?: number;
}

/**
 * Keyword entry. Accepts a comma-separated paste, trims, and drops
 * duplicates without regard to case, then tells the person what it did.
 */
export function KeywordInput({value, onChange, max = 10}: KeywordInputProps) {
  const [draft, setDraft] = useState('');
  const [note, setNote] = useState<string | null>(null);

  const add = () => {
    const seen = new Set(value.map((k) => k.toLowerCase()));
    const parts = draft.split(',').map((p) => p.trim()).filter(Boolean);
    const added: string[] = [];
    let duplicates = 0;
    for (const part of parts) {
      const key = part.toLowerCase();
      if (seen.has(key)) { duplicates++; continue; }
      if (value.length + added.length >= max) break;
      seen.add(key);
      added.push(part);
    }
    if (added.length) onChange([...value, ...added]);
    setDraft('');
    setNote(duplicates ? `${duplicates === 1 ? 'One keyword was' : `${duplicates} keywords were`} already in the list.` : null);
  };

  const count = value.length;
  const guidance =
    count === 0 ? 'Add 2–3 specific keywords for the best results.' :
    count === 1 ? 'Add one or two more for a better-ranked article.' :
    count >= max ? `That's the limit of ${max}.` : 'Good. More specific keywords rank better.';

  return (
    <VStack gap={3}>
      <InputGroup label="What do you want to write about?" description="Press Enter or paste a comma-separated list.">
        <TextInput
          label="Keyword"
          isLabelHidden
          placeholder="e.g. content marketing for SaaS"
          value={draft}
          onChange={setDraft}
          onEnter={add}
          isDisabled={count >= max}
          disabledMessage={`You've added ${max} keywords.`}
        />
        <Button label="Add keyword" isIconOnly icon={<Icon icon={PlusIcon} />} tooltip="Add keyword" onClick={add} isDisabled={!draft.trim() || count >= max} />
      </InputGroup>
      {count > 0 && (
        <HStack gap={2} wrap="wrap">
          {value.map((k) => (
            <Token key={k} label={k} color="purple" onRemove={() => onChange(value.filter((x) => x !== k))} />
          ))}
        </HStack>
      )}
      <HStack gap={3} hAlign="between" wrap="wrap">
        <Text type="supporting" color="secondary">{note ?? guidance}</Text>
        <Text type="supporting" color="secondary" hasTabularNumbers>{count} / {max}</Text>
      </HStack>
    </VStack>
  );
}
