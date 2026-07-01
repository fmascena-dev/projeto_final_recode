import { useEffect, useRef, useState } from 'react';

export function useCountUp(target, { duration = 1200, start = 0, enabled = true } = {}) {
  const [value, setValue] = useState(start);
  const raf = useRef(null);

  useEffect(() => {
    if (!enabled || target === 0) {
      setValue(target);
      return;
    }

    const startTime = performance.now();
    const diff = target - start;

    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setValue(Math.round(start + diff * easeOut(progress)));
      if (progress < 1) {
        raf.current = requestAnimationFrame(tick);
      }
    };

    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, start, enabled]);

  return value;
}
