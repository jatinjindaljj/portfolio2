"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./LinkArrow.module.css";

export default function LinkArrow() {
  const arrowRef = useRef(null);
  const [size, setSize] = useState({ width: 330, height: 45 });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setSize({ width, height });
    });
    observer.observe(arrowRef.current);
    return () => observer.disconnect();
  }, []);

  const { width, height } = size;
  const tipX = width - height * .15;
  const tipY = height * .15;
  const bendX = width - height * .9;

  return (
    <svg ref={arrowRef} className={styles.arrow} viewBox={`0 0 ${width} ${height}`} fill="none" aria-hidden="true">
      <path className={styles.arrowLine} pathLength="1" d={`M1 ${height - 2} H${bendX} L${tipX} ${tipY}`} />
      <path className={styles.arrowHead} pathLength="1" d={`M${tipX - height * .28} ${tipY + height * .08} L${tipX} ${tipY} L${tipX + height * .08} ${tipY + height * .28}`} />
    </svg>
  );
}
