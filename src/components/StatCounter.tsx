import {useEffect, useMemo, useState} from 'react';

interface StatCounterProps {
  value: string;
  active: boolean;
  delayMs?: number;
}

export function StatCounter({value, active, delayMs = 0}: StatCounterProps) {
  const parsed = useMemo(() => {
    const match = value.match(/^([^0-9]*?)(\d+)(.*)$/);
    if (!match) return null;
    return {
      prefix: match[1],
      target: Number(match[2]),
      suffix: match[3],
    };
  }, [value]);

  const [displayNumber, setDisplayNumber] = useState<number>(() =>
    parsed ? 0 : 0,
  );

  useEffect(() => {
    if (!parsed || !active) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplayNumber(parsed.target);
      return;
    }

    const duration = Math.min(1600, Math.max(950, 850 + parsed.target * 2));
    let rafId = 0;
    let startTime: number | null = null;

    const tick = (now: number) => {
      if (startTime === null) {
        startTime = now + delayMs;
      }

      if (now < startTime) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(parsed.target * eased);

      setDisplayNumber(current);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayNumber(parsed.target);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [active, delayMs, parsed]);

  if (!parsed) {
    return <>{value}</>;
  }

  return (
    <>
      {parsed.prefix}
      {active ? displayNumber : 0}
      {parsed.suffix}
    </>
  );
}
