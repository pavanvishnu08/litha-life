import { useEffect, useState, useRef, type RefObject } from 'react';

/**
 * Lightweight IntersectionObserver hook.
 * Once the element enters the viewport it stays `isInView = true` (one-shot trigger).
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.15
): { ref: RefObject<T | null>; isInView: boolean } {
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}
