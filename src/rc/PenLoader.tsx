import {useEffect, useRef} from 'react';
import {VStack} from '@astryxdesign/core/VStack';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {PEN_STILL_FRAME, penWritingLottie} from './penLottie';

/**
 * The pen writing a line, on a loop (Lottie, SVG renderer). lottie-web
 * rewrites the data it is given in place, so each mount gets its own copy.
 * Reduced motion shows the finished line, still.
 */
export function PenLoader({width = 200, height = 120}: {width?: number; height?: number}) {
  const host = useRef<HTMLDivElement>(null);
  const isStill = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    const container = host.current;
    if (!container) return;
    let anim: {destroy: () => void; goToAndStop: (f: number, isFrame: boolean) => void} | null = null;
    let isGone = false;
    // Loaded only when the pen is on screen: lottie-web stays out of the main bundle.
    import('lottie-web').then(({default: lottie}) => {
      if (isGone) return;
      anim = lottie.loadAnimation({
      container,
      renderer: 'svg',
      loop: !isStill,
      autoplay: !isStill,
      // A JSON round trip, not structuredClone: the data reuses objects, and
      // lottie-web must get a separate copy of each one to rewrite.
      animationData: JSON.parse(JSON.stringify(penWritingLottie)),
      });
      if (isStill) anim.goToAndStop(PEN_STILL_FRAME, true);
    });
    return () => {
      isGone = true;
      anim?.destroy();
    };
  }, [isStill]);

  return <VStack ref={host} width={width} height={height} aria-hidden="true" />;
}
