"use client";

import Image from "next/image";
import useEnterWhenFullyVisible from "./useEnterWhenFullyVisible";
import styles from "./HumanaShowcase.module.css";

export default function HumanaShowcase({ cover }) {
  const { ref, entered } = useEnterWhenFullyVisible();

  return (
    <div
      ref={ref}
      className={`${styles.showcase} ${entered ? styles.entered : ""}`}
      role="img"
      aria-label="Humana learning interface with a central phone, two course cards fanning open on the left, and a study task panel on the right"
    >
      <span className={styles.brand} aria-hidden="true">humana</span>
      <div className={styles.card} aria-hidden="true" />
      <Image unoptimized className={`${styles.piece} ${styles.mainFrame}`} src={cover.mainFrame} width={278} height={531} alt="" />
      <Image unoptimized className={`${styles.piece} ${styles.leftTop}`} src={cover.leftTop} width={221} height={154} alt="" />
      <Image unoptimized className={`${styles.piece} ${styles.leftBottom}`} src={cover.leftBottom} width={209} height={134} alt="" />
      <Image unoptimized className={`${styles.piece} ${styles.rightImage}`} src={cover.rightImage} width={233} height={185} alt="" />
      <Image unoptimized className={`${styles.piece} ${styles.floatingMenu}`} src={cover.floatingMenu} width={87} height={56} alt="" />
    </div>
  );
}
