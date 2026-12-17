import {useCallback, useEffect, useRef, useState} from 'react';

interface UseContinuousRailOptions {
  itemCount: number;
  speedPxPerSec: number;
  paused?: boolean;
  resetKey?: string;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function useContinuousRail({
  itemCount,
  speedPxPerSec,
  paused = false,
  resetKey,
}: UseContinuousRailOptions) {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const posRef = useRef(0);
  const lastAppliedRef = useRef(0);
  const tweenCancelRef = useRef<(() => void) | null>(null);
  const isTweeningRef = useRef(false);
  const userPauseUntilRef = useRef(0);

  const getLoopWidth = useCallback((rail: HTMLDivElement): number => {
    if (itemCount <= 1) return 0;
    const first = rail.children[0] as HTMLElement | undefined;
    const mirrorFirst = rail.children[itemCount] as HTMLElement | undefined;
    if (first && mirrorFirst) {
      return mirrorFirst.offsetLeft - first.offsetLeft;
    }
    return rail.scrollWidth / 2;
  }, [itemCount]);

  const updateActiveDot = useCallback(
    (rail: HTMLDivElement) => {
      if (itemCount <= 0) return;
      const loopWidth = getLoopWidth(rail);
      if (loopWidth <= 0) {
        setActiveIndex(0);
        return;
      }
      const step = loopWidth / itemCount;
      const normalized =
        ((rail.scrollLeft % loopWidth) + loopWidth) % loopWidth;
      const idx =
        Math.floor((normalized + step * 0.45) / step) % itemCount;
      setActiveIndex(idx);
    },
    [getLoopWidth, itemCount],
  );

  useEffect(() => {
    tweenCancelRef.current?.();
    isTweeningRef.current = false;
    posRef.current = 0;
    lastAppliedRef.current = 0;
    setActiveIndex(0);
    if (railRef.current) {
      railRef.current.scrollLeft = 0;
    }
  }, [resetKey, itemCount]);

  useEffect(() => {
    if (paused || itemCount <= 1) return;

    let rafId = 0;
    let prevTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - prevTime, 64);
      prevTime = now;

      const rail = railRef.current;
      if (
        rail &&
        !document.hidden &&
        !isTweeningRef.current &&
        now >= userPauseUntilRef.current
      ) {
        const loopWidth = getLoopWidth(rail);
        if (loopWidth > 0) {
          // If the user dragged or scrolled manually, adopt their position seamlessly.
          if (Math.abs(rail.scrollLeft - lastAppliedRef.current) > 2.5) {
            posRef.current = rail.scrollLeft;
          }

          posRef.current += (speedPxPerSec * dt) / 1000;
          if (posRef.current >= loopWidth) {
            posRef.current -= loopWidth;
          }

          rail.scrollLeft = posRef.current;
          lastAppliedRef.current = rail.scrollLeft;
          updateActiveDot(rail);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [getLoopWidth, itemCount, paused, speedPxPerSec, updateActiveDot]);

  const animateBy = useCallback(
    (targetDelta: number, durationMs = 520) => {
      const rail = railRef.current;
      if (!rail) return;
      const loopWidth = getLoopWidth(rail);
      if (loopWidth <= 0) return;

      tweenCancelRef.current?.();
      isTweeningRef.current = true;

      const startPos = rail.scrollLeft;
      const startTime = performance.now();
      let rafId = 0;
      let cancelled = false;

      tweenCancelRef.current = () => {
        cancelled = true;
        window.cancelAnimationFrame(rafId);
        isTweeningRef.current = false;
      };

      const step = (now: number) => {
        if (cancelled) return;
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = easeInOutCubic(progress);
        let nextPos = startPos + targetDelta * eased;

        if (nextPos >= loopWidth) {
          nextPos -= loopWidth;
        } else if (nextPos < 0) {
          nextPos += loopWidth;
        }

        posRef.current = nextPos;
        rail.scrollLeft = nextPos;
        lastAppliedRef.current = rail.scrollLeft;
        updateActiveDot(rail);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          isTweeningRef.current = false;
        }
      };

      rafId = window.requestAnimationFrame(step);
    },
    [getLoopWidth, updateActiveDot],
  );

  const scrollNext = useCallback(() => {
    const rail = railRef.current;
    if (!rail || itemCount <= 1) return;
    const loopWidth = getLoopWidth(rail);
    if (loopWidth <= 0) return;
    const step = loopWidth / itemCount;
    animateBy(step, 520);
  }, [animateBy, getLoopWidth, itemCount]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const rail = railRef.current;
      if (!rail || itemCount <= 1) return;
      const loopWidth = getLoopWidth(rail);
      if (loopWidth <= 0) return;
      const step = loopWidth / itemCount;
      const currentNorm =
        ((rail.scrollLeft % loopWidth) + loopWidth) % loopWidth;
      const targetNorm = index * step;
      let delta = targetNorm - currentNorm;
      if (delta < -loopWidth / 2) delta += loopWidth;
      if (delta > loopWidth / 2) delta -= loopWidth;
      animateBy(delta, 560);
    },
    [animateBy, getLoopWidth, itemCount],
  );

  const onScroll = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    if (
      !isTweeningRef.current &&
      Math.abs(rail.scrollLeft - lastAppliedRef.current) > 3
    ) {
      posRef.current = rail.scrollLeft;
      lastAppliedRef.current = rail.scrollLeft;
      userPauseUntilRef.current = performance.now() + 450;
    }
    updateActiveDot(rail);
  }, [updateActiveDot]);

  return {
    railRef,
    activeIndex,
    onScroll,
    scrollNext,
    scrollToIndex,
  };
}
