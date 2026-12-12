import React, { useEffect, useRef, useState } from 'react';

interface ScrollCounterProps {
  target: number;
  startFrom?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export const ScrollCounter: React.FC<ScrollCounterProps> = ({
  target,
  startFrom,
  prefix = '',
  suffix = '',
  durationMs = 680,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const effectiveStart = startFrom !== undefined ? startFrom : target === 0 ? 100 : 0;
  const [displayValue, setDisplayValue] = useState<number>(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(target);
      return;
    }

    // Reset to startFrom until scrolled into view
    setDisplayValue(effectiveStart);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            observer.unobserve(entry.target);

            const startTime = performance.now();
            const step = (now: number) => {
              const elapsed = now - startTime;
              const progress = Math.min(1, elapsed / durationMs);
              // easeOutCubic
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(effectiveStart + (target - effectiveStart) * eased);
              setDisplayValue(current);

              if (progress < 1) {
                requestAnimationFrame(step);
              } else {
                setDisplayValue(target);
              }
            };

            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, effectiveStart, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};
