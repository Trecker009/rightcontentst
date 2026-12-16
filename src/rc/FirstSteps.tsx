import {Fragment} from 'react';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {Divider} from '@astryxdesign/core/Divider';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {StackItem} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {useMediaQuery} from '@astryxdesign/core/hooks';

export interface FirstStep {
  title: string;
  description: string;
  href: string;
  actionLabel: string;
  isDone?: boolean;
  /** The current step: it carries the page's one primary button. */
  isPrimary?: boolean;
  /** A supporting action in the palette's pink, set apart from the purple primary. */
  tone?: 'pink';
}

/**
 * The path to a first published article: three numbered steps read top to
 * bottom, every action in one right-hand column. The current step is the only
 * one in the accent colour and the only one with a primary button.
 */
export function FirstSteps({steps}: {steps: FirstStep[]}) {
  const isPhone = useMediaQuery('(max-width: 640px)');
  return (
    <VStack gap={0}>
      {steps.map((step, i) => {
        const button = (
          <Button
            label={step.actionLabel}
            variant={step.isPrimary || step.tone === 'pink' ? 'primary' : 'secondary'}
            href={step.href}
          />
        );
        // A pink step fills the button from the palette's pink via .rc-pink.
        const action = step.tone === 'pink' ? <HStack className="rc-pink">{button}</HStack> : button;
        return (
          <Fragment key={step.title}>
            {i > 0 && <Divider />}
            <HStack gap={4} vAlign="start" paddingBlock={4}>
              <Text size="2xl" weight="semibold" hasTabularNumbers color={step.isPrimary && !step.isDone ? 'accent' : 'secondary'}>
                {i + 1}
              </Text>
              <StackItem size="fill">
                <VStack gap={1}>
                  <HStack gap={2} vAlign="center">
                    <Heading level={3}>{step.title}</Heading>
                    {step.isDone && <Badge label="Done" variant="success" />}
                    {step.isPrimary && !step.isDone && <Badge label="Next" variant="neutral" />}
                  </HStack>
                  <Text type="supporting" color="secondary">{step.description}</Text>
                  {isPhone && <HStack paddingBlock={2}>{action}</HStack>}
                </VStack>
              </StackItem>
              {!isPhone && action}
            </HStack>
          </Fragment>
        );
      })}
    </VStack>
  );
}
