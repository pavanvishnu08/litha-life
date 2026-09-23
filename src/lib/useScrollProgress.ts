import { useEffect, useState, useRef, type RefObject } from 'react';

/**
 * Returns a normalised scroll progress (0 → 1) for the element referenced
 * by the returned ref.  0 = element top enters viewport bottom,
 * 1 = element bottom leaves viewport top.
 */
export function useScrollProgress<T extends HTMLElement = HTMLDivElement>(): {
  ref: RefObject<T | null>;
  progress: number;
} {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ticking = false;

    function update() {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;

      // 0 when element top hits viewport bottom, 1 when element bottom leaves top
      const total = viewH + rect.height;
      const current = viewH - rect.top;
      const p = Math.min(1, Math.max(0, current / total));
      setProgress(p);
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    update(); // initial

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { ref, progress };
}
