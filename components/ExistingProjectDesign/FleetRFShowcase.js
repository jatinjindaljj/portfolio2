"use client";

import Image from "next/image";
import useEnterWhenFullyVisible from "./useEnterWhenFullyVisible";
import styles from "./FleetRFShowcase.module.css";

export default function FleetRFShowcase({ cover }) {
  const { ref, entered } = useEnterWhenFullyVisible();

  return (
    <div
      ref={ref}
      className={`${styles.showcase} ${entered ? styles.entered : ""}`}
      style={{ backgroundImage: `url("${cover.background}")` }}
      role="img"
      aria-label="FleetRF ground control station on a central monitor, with mission and map screens on two phones"
    >
      <Image unoptimized className={`${styles.device} ${styles.monitor}`} src={cover.monitor} width={685} height={396} alt="" />
      <Image unoptimized className={`${styles.device} ${styles.leftPhone}`} src={cover.leftPhone} width={155} height={299} alt="" />
      <Image unoptimized className={`${styles.device} ${styles.rightPhone}`} src={cover.rightPhone} width={155} height={299} alt="" />
    </div>
  );
}
