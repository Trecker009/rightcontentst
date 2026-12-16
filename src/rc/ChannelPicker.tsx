import {Badge} from '@astryxdesign/core/Badge';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {SelectableCard} from '@astryxdesign/core/SelectableCard';
import {SelectableCardGroup} from '@astryxdesign/core/SelectableCardGroup';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {Button} from '@astryxdesign/core/Button';
import type {Channel, ChannelId} from './data';
import {LockIcon} from './icons';

export interface ChannelPickerProps {
  channels: Channel[];
  value: ChannelId[];
  onChange: (value: ChannelId[]) => void;
  /** How many channels besides Blog this plan allows. */
  limit: number;
  onUpgrade: () => void;
}

function statusBadge(channel: Channel) {
  switch (channel.availability) {
    case 'included': return <Badge label="Always included" variant="neutral" />;
    case 'locked': return channel.connection === 'soon'
      ? <Badge label="Coming soon" variant="neutral" />
      : <Badge label="Higher plan" variant="purple" icon={<Icon icon={LockIcon} size="xsm" />} />;
    case 'soon': return <Badge label="Coming soon" variant="neutral" />;
    default: return null;
  }
}

/**
 * Pick where an article is published. One card per channel, one status
 * vocabulary (Always included / Higher plan / Coming soon) shared with
 * Settings › Channels.
 */
export function ChannelPicker({channels, value, onChange, limit, onUpgrade}: ChannelPickerProps) {
  const social = value.filter((id) => id !== 'blog');
  const atLimit = social.length >= limit;

  return (
    <VStack gap={3}>
      <SelectableCardGroup
        label="Publish to"
        description={`Blog is always included. Your Free plan adds ${limit} social channel.`}
        type="multiple"
        value={value}
        onChange={(next: string[]) => {
          const ids = next as ChannelId[];
          onChange(ids.includes('blog') ? ids : ['blog', ...ids]);
        }}>
        {channels.map((channel) => {
          const isSelected = value.includes(channel.id);
          const isDisabled =
            channel.availability === 'included' ||
            channel.availability === 'locked' ||
            channel.availability === 'soon' ||
            (!isSelected && atLimit);
          return (
            <SelectableCard key={channel.id} value={channel.id} label={channel.name} isDisabled={isDisabled} width={200} padding={3}>
              <VStack gap={2}>
                <HStack gap={2} vAlign="center">
                  <Icon icon={channel.icon} size="md" color={isSelected ? 'accent' : 'secondary'} />
                  <Text weight="medium">{channel.name}</Text>
                </HStack>
                {statusBadge(channel)}
              </VStack>
            </SelectableCard>
          );
        })}
      </SelectableCardGroup>
      <HStack gap={2} vAlign="center" wrap="wrap">
        <Text type="supporting" color="secondary" hasTabularNumbers>
          {social.length} of {limit} social channel used
        </Text>
        <Button label="Compare plans" variant="ghost" onClick={onUpgrade} />
      </HStack>
    </VStack>
  );
}
