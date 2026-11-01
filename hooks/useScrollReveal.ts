import { useEffect, useRef, useState, useCallback } from 'react';

interface ScrollRevealOptions {
  /** Percentage of the element that must be visible (0–1). Default: 0.15 */
  threshold?: number;
  /** Root margin passed to IntersectionObserver. Default: "0px 0px -50px 0px" */
  rootMargin?: string;
  /** If true the callback fires only on the first intersection. Default: true */
  triggerOnce?: boolean;
}

/**
 * Detects when a DOM element enters the viewport using IntersectionObserver.
 *
 * @returns `ref` – attach to the target element; `isInView` – whether the
 *   element is currently (or has been) in view.
 */
export function useScrollReveal({
  threshold = 0.15,
  rootMargin = '0px 0px -50px 0px',
  triggerOnce = true,
}: ScrollRevealOptions = {}) {
  const ref = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  // Keep a stable ref to `triggerOnce` so the callback doesn't need to
  // re-create the observer when the option changes.
  const triggerOnceRef = useRef(triggerOnce);
  triggerOnceRef.current = triggerOnce;

  const handleIntersect = useCallback(
    (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnceRef.current) {
            observer.unobserve(entry.target);
          }
        } else if (!triggerOnceRef.current) {
          setIsInView(false);
        }
      });
    },
    [],
  );

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Fall back to "always visible" when IntersectionObserver is unavailable.
    if (typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(handleIntersect, {
      threshold,
      rootMargin,
    });

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, handleIntersect]);

  return { ref, isInView } as const;
}
