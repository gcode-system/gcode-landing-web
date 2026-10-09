import { introMotionState } from '@application/recoil/IntroMotion';
import { useLenis } from '@studio-freight/react-lenis';
import { useEffect, type RefObject } from 'react';
import { useRecoilValue } from 'recoil';

/**
 * Keep Lenis' scroll limit in sync with late layout changes.
 * No DOM nodes or CSS are introduced by this component.
 */
export function LenisResizeSync({
  contentRef,
}: {
  contentRef: RefObject<HTMLDivElement>;
}): null {
  const lenis = useLenis();
  const isEndedIntroMotion = useRecoilValue(introMotionState);

  useEffect(() => {
    const content = contentRef.current;
    // The Hero controls stop()/start() while its intro animation runs.
    if (!lenis || !isEndedIntroMotion || !content) return;

    let active = true;
    let frame = 0;

    const requestResize = () => {
      if (!active || frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (active) lenis.resize();
      });
    };

    // Images, hydrated components, fonts and responsive layouts can all
    // change the height after Lenis has calculated its initial scroll limit.
    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(requestResize)
        : null;
    observer?.observe(content);

    // Image/iframe loads also notify us in environments where a changed
    // intrinsic size doesn't trigger an observed content-box resize.
    content.addEventListener('load', requestResize, true);
    window.addEventListener('resize', requestResize);
    window.addEventListener('pageshow', requestResize);

    // Webfonts can change text wrapping without a network image load.
    if (document.fonts) {
      void document.fonts.ready.then(requestResize).catch(() => {});
    }

    requestResize();

    return () => {
      active = false;
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      content.removeEventListener('load', requestResize, true);
      window.removeEventListener('resize', requestResize);
      window.removeEventListener('pageshow', requestResize);
    };
  }, [lenis, isEndedIntroMotion, contentRef]);

  return null;
}
