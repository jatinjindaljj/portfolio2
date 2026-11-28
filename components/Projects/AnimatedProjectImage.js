"use client";

import useEnterWhenFullyVisible from "./useEnterWhenFullyVisible";
import styles from "./AnimatedProjectImage.module.css";

export default function AnimatedProjectImage({ src, alt }) {
  const { ref, entered } = useEnterWhenFullyVisible();

  return (
    <img
      ref={ref}
      className={`${styles.image} ${entered ? styles.entered : ""}`}
      src={src}
      alt={alt || ""}
      loading="lazy"
    />
  );
}
