"use client";

import { useEffect, useRef, useState } from "react";

export default function useEnterWhenFullyVisible() {
  const ref = useRef(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!ref.current || !window.IntersectionObserver) {
      setEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const frame = entry.rootBounds;
        const image = entry.boundingClientRect;
        // Allow a couple of pixels of rounding at the viewport edge.
        const fullyVisible = entry.intersectionRatio >= 0.99;
        const tooTallToFit = frame && image.height > frame.height;
        const visibleInShortView = tooTallToFit &&
          entry.intersectionRect.height >= frame.height - 2;

        if (fullyVisible || visibleInShortView) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: [0, 0.5, 0.75, 0.99, 1] }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, entered };
}
