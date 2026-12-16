import type {ReactNode} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {StackItem} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';

export interface SettingsSectionProps {
  title: string;
  description?: string;
  /** Section-level action, top right (e.g. Connect an account). */
  action?: ReactNode;
  children?: ReactNode;
}

/** A titled group of settings in one card. Every settings tab is built from these. */
export function SettingsSection({title, description, action, children}: SettingsSectionProps) {
  return (
    <Card>
      <VStack gap={4}>
        <HStack gap={3} vAlign="start" wrap="wrap">
          <StackItem size="fill">
            <VStack gap={1}>
              <Heading level={2}>{title}</Heading>
              {description && <Text color="secondary">{description}</Text>}
            </VStack>
          </StackItem>
          {action}
        </HStack>
        {children}
      </VStack>
    </Card>
  );
}
