import type {ComponentType, ReactNode, SVGProps} from 'react';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {ListItem} from '@astryxdesign/core/List';
import {Text} from '@astryxdesign/core/Text';
import type {ConnectionState} from './data';

const STATE_LABEL: Record<ConnectionState, string> = {
  connected: 'Connected',
  'not-connected': 'Not connected',
  soon: 'Coming soon',
};

export interface ConnectionRowProps {
  name: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  state: ConnectionState;
  /** One action, matched to the state: Connect / Manage. None while Coming soon. */
  action?: ReactNode;
}

/** One integration row. Status is a word, never colour alone. */
export function ConnectionRow({name, description, icon, state, action}: ConnectionRowProps) {
  return (
    <ListItem
      label={name}
      description={description}
      startContent={<Icon icon={icon} size="md" color="secondary" />}
      endContent={
        <HStack gap={3} vAlign="center">
          <Text type="supporting" color={state === 'connected' ? 'primary' : 'secondary'}>{STATE_LABEL[state]}</Text>
          {action}
        </HStack>
      }
    />
  );
}
