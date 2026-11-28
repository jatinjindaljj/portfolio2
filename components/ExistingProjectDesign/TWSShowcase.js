"use client";

import Image from "next/image";
import useEnterWhenFullyVisible from "./useEnterWhenFullyVisible";
import styles from "./TWSShowcase.module.css";

export default function TWSShowcase({ cover }) {
  const { ref, entered } = useEnterWhenFullyVisible();

  return (
    <div
      ref={ref}
      className={`${styles.showcase} ${entered ? styles.entered : ""}`}
      role="img"
      aria-label="TWS interface with three panels on the left and a mobile dashboard on the right"
    >
      <div className={styles.card} />
      <Image unoptimized className={`${styles.piece} ${styles.leftTop}`} src={cover.leftTop} width={274} height={161} alt="" />
      <Image unoptimized className={`${styles.piece} ${styles.leftMiddle}`} src={cover.leftMiddle} width={275} height={52} alt="" />
      <Image unoptimized className={`${styles.piece} ${styles.leftBottom}`} src={cover.leftBottom} width={276} height={168} alt="" />
      <Image unoptimized className={styles.rightMobile} src={cover.rightMobile} width={575} height={665} alt="" />
    </div>
  );
}
