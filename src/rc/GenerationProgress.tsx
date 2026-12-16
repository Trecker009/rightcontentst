import {useLayoutEffect, useRef} from 'react';
import gsap from 'gsap';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {Text} from '@astryxdesign/core/Text';
import {StackItem} from '@astryxdesign/core/Stack';
import {VStack} from '@astryxdesign/core/VStack';
import {CHANNELS, type ChannelId} from './data';
import {CheckIcon, StepCurrentIcon, StepPendingIcon} from './icons';
import {PenLoader} from './PenLoader';
import {GENERATION_STEPS} from './sample';

export interface GenerationProgressProps {
  /** Index of the step in progress; GENERATION_STEPS.length when finished. */
  step: number;
  keywords: string[];
  channels: ChannelId[];
  onCancel: () => void;
}

/**
 * While an article is written: what is happening now, how far along it is,
 * every stage in order, and what was asked for. Leaving the page does not stop it.
 */
export function GenerationProgress({step, keywords, channels, onCancel}: GenerationProgressProps) {
  const total = GENERATION_STEPS.length;
  const current = GENERATION_STEPS[Math.min(step, total - 1)];
  const percent = Math.round((Math.min(step, total) / total) * 100);
  const isStill = useMediaQuery('(prefers-reduced-motion: reduce)');
  const root = useRef<HTMLDivElement>(null);

  // GSAP, entrance: the card rises in and the stages follow one after another.
  // Transform and opacity only; nothing moves when reduced motion is on.
  useLayoutEffect(() => {
    if (isStill || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.astryx-card', {y: 12, opacity: 0, duration: 0.45, ease: 'power3.out'});
      gsap.from('[role="listitem"]', {y: 8, opacity: 0, duration: 0.35, ease: 'power2.out', stagger: 0.06, delay: 0.15});
    }, root);
    return () => ctx.revert();
  }, [isStill]);

  // GSAP, each new stage: the finished check pops, the current row slides in its detail.
  useLayoutEffect(() => {
    if (isStill || !root.current || step === 0) return;
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>('[role="listitem"]');
      const done = rows[step - 1]?.querySelector('svg');
      if (done) gsap.fromTo(done, {scale: 0.5, opacity: 0}, {scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2.2)'});
      if (rows[step]) gsap.fromTo(rows[step], {x: -6, opacity: 0.4}, {x: 0, opacity: 1, duration: 0.35, ease: 'power2.out'});
    }, root);
    return () => ctx.revert();
  }, [step, isStill]);


  return (
    <VStack hAlign="center" paddingBlock={6} ref={root}>
      <Card padding={8} width="100%" maxWidth={720}>
        <VStack gap={6}>
          <VStack gap={3} hAlign="center">
            <PenLoader />
            <Heading level={1}>Writing your article</Heading>
            <Text color="secondary">This takes about a minute. You can leave this page; we’ll keep going.</Text>
          </VStack>

          <ProgressBar
            label={`${current.label}…`}
            value={percent}
            hasValueLabel
          />

          <VStack gap={4} role="list" aria-label="Generation steps">
            {GENERATION_STEPS.map((s, i) => {
              const isDone = i < step;
              const isNow = i === step;
              return (
                <HStack key={s.label} gap={3} vAlign="center" role="listitem">
                  <Icon
                    icon={isDone ? CheckIcon : isNow ? StepCurrentIcon : StepPendingIcon}
                    color={isDone ? 'success' : isNow ? 'accent' : 'disabled'}
                  />
                  <StackItem size="fill">
                    <Text weight={isNow ? 'semibold' : 'normal'} color={isDone || isNow ? 'primary' : 'secondary'}>
                      {s.label}
                    </Text>
                  </StackItem>
                  {/* Status sits at the row's right edge, so the stage names read as one column. */}
                  {(isDone || isNow) && (
                    <Text type="supporting" color={isNow ? 'accent' : 'secondary'} justify="end">
                      {isDone ? 'Done' : s.detail}
                    </Text>
                  )}
                </HStack>
              );
            })}
          </VStack>

          <Divider />

          <VStack gap={3}>
            <HStack gap={3} vAlign="center" wrap="wrap">
              <Text color="secondary">Keywords</Text>
              {keywords.map((k) => <Badge key={k} label={k} variant="purple" />)}
            </HStack>
            <HStack gap={3} vAlign="center" wrap="wrap">
              <Text color="secondary">Channels</Text>
              {channels.map((c) => <Badge key={c} label={CHANNELS.find((ch) => ch.id === c)?.name ?? c} variant="neutral" />)}
            </HStack>
          </VStack>

          <HStack hAlign="center">
            <Button label="Stop and keep my keywords" variant="ghost" onClick={onCancel} />
          </HStack>
        </VStack>
      </Card>
    </VStack>
  );
}
