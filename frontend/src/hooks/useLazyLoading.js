import { useState, useEffect, useRef } from "react";

// Hook for lazy loading with Intersection Observer
export const useLazyLoading = (threshold = 0.1, rootMargin = "50px") => {
  const [isInView, setIsInView] = useState(false);
  const elementRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [elementRef, isInView];
};
