"use client";

import Image from "next/image";
import useEnterWhenFullyVisible from "./useEnterWhenFullyVisible";
import styles from "./KarobuyShowcase.module.css";

export default function KarobuyShowcase({ cover }) {
  const { ref, entered } = useEnterWhenFullyVisible();

  return (
    <div
      ref={ref}
      className={`${styles.showcase} ${entered ? styles.entered : ""}`}
      style={{ backgroundImage: `url("${cover.background}")` }}
      role="img"
      aria-label="Karobuy shopping and order summary screens on a green background"
    >
      <Image unoptimized className={`${styles.screen} ${styles.topScreen}`} src={cover.topScreen} width={307} height={463} alt="" />
      <Image unoptimized className={`${styles.screen} ${styles.bottomScreen}`} src={cover.bottomScreen} width={308} height={454} alt="" />
    </div>
  );
}
