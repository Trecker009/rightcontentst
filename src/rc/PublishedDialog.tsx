import {useLayoutEffect, useRef} from 'react';
import gsap from 'gsap';
import {Button} from '@astryxdesign/core/Button';
import {Dialog} from '@astryxdesign/core/Dialog';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {CHANNELS, type ChannelId} from './data';

export interface PublishedDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  title: string;
  /** Channels picked for this article. The blog is where it goes live; the rest get social posts. */
  channels: ChannelId[];
  onGoToArticles: () => void;
}

const RAYS = 8;
const names = (ids: ChannelId[]) => {
  const list = ids.map((id) => CHANNELS.find((c) => c.id === id)?.name ?? id);
  return list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`;
};

/**
 * Shown the moment an article is published. The badge pops in, the check
 * draws itself, a ring ripples out and a short burst of rays marks the
 * moment, then the text and actions rise in. Reduced motion shows it all still.
 */
export function PublishedDialog({isOpen, onOpenChange, title, channels, onGoToArticles}: PublishedDialogProps) {
  const social = channels.filter((c) => c !== 'blog');
  return (
    <Dialog isOpen={isOpen} onOpenChange={onOpenChange} width={440} padding={8}>
      {isOpen && (
        <PublishedBody
          title={title}
          social={social}
          onClose={() => onOpenChange(false)}
          onGoToArticles={onGoToArticles}
        />
      )}
    </Dialog>
  );
}

function PublishedBody({title, social, onClose, onGoToArticles}: {title: string; social: ChannelId[]; onClose: () => void; onGoToArticles: () => void}) {
  const root = useRef<HTMLDivElement>(null);
  const isStill = useMediaQuery('(prefers-reduced-motion: reduce)');

  useLayoutEffect(() => {
    if (isStill || !root.current) return;
    // Explicit start and end values on every tween (never .from): a re-run in
    // development must not read a half-animated state as the end state.
    const ctx = gsap.context(() => {
      const check = root.current!.querySelector<SVGPathElement>('[data-part="check"]')!;
      const length = check.getTotalLength();
      const tl = gsap.timeline({defaults: {ease: 'power3.out'}});
      tl.fromTo('[data-part="badge"]', {scale: 0.4, opacity: 0}, {scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.8)', clearProps: 'transform,opacity'})
        .fromTo('[data-part="ring"]', {attr: {r: 36}, opacity: 0.6}, {attr: {r: 50}, opacity: 0, duration: 0.8}, 0.1)
        .fromTo(check, {strokeDasharray: length, strokeDashoffset: length}, {strokeDashoffset: 0, duration: 0.4, ease: 'power2.inOut'}, 0.25)
        .fromTo('[data-part="ray"]', {strokeDasharray: 10, strokeDashoffset: 10, opacity: 1}, {strokeDashoffset: 0, duration: 0.3, stagger: 0.02}, 0.4)
        .to('[data-part="ray"]', {opacity: 0, duration: 0.4, ease: 'power1.in'}, 0.8)
        .fromTo('[data-part="copy"] > *, [data-part="actions"]', {y: 10, opacity: 0}, {y: 0, opacity: 1, duration: 0.4, stagger: 0.07, clearProps: 'transform,opacity'}, 0.35);
    }, root);
    return () => ctx.revert();
  }, [isStill]);

  return (
    <VStack ref={root} gap={6} hAlign="center">
      <svg data-part="badge" width="120" height="120" viewBox="0 0 120 120" aria-hidden="true" style={{overflow: 'visible'}}>
        {Array.from({length: RAYS}, (_, i) => {
          const a = (i / RAYS) * Math.PI * 2 - Math.PI / 2;
          return (
            <line
              key={i}
              data-part="ray"
              x1={60 + Math.cos(a) * 46} y1={60 + Math.sin(a) * 46}
              x2={60 + Math.cos(a) * 56} y2={60 + Math.sin(a) * 56}
              stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round"
              opacity={isStill ? 0 : undefined}
            />
          );
        })}
        <circle data-part="ring" cx="60" cy="60" r="36" fill="none" stroke="var(--color-accent)" strokeWidth="2" opacity={0} />
        <circle cx="60" cy="60" r="36" fill="var(--color-accent)" />
        <path data-part="check" d="M44 61 L55 72 L77 49" fill="none" stroke="var(--color-on-accent)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <VStack data-part="copy" gap={2} hAlign="center">
        <Heading level={2} justify="center">Your article is published</Heading>
        <Text color="secondary" justify="center">“{title || 'Untitled'}” is live on your blog.</Text>
        {social.length > 0 && (
          <HStack gap={2} vAlign="center" hAlign="center" wrap="wrap">
            {social.map((id) => {
              const c = CHANNELS.find((ch) => ch.id === id)!;
              return <Icon key={id} icon={c.icon} />;
            })}
            <Text type="supporting" color="secondary">Posts made for {names(social)}. Find them in Social posts.</Text>
          </HStack>
        )}
      </VStack>

      <HStack data-part="actions" gap={3} hAlign="center" wrap="wrap">
        <Button label="Go to articles" variant="primary" onClick={onGoToArticles} />
        <Button label="Keep editing" onClick={onClose} />
      </HStack>
    </VStack>
  );
}
