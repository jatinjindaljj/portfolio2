"use client";

import Image from "next/image";
import useEnterWhenFullyVisible from "./useEnterWhenFullyVisible";
import styles from "./FastinvoiceShowcase.module.css";

export default function FastinvoiceShowcase({ cover }) {
  const { ref, entered } = useEnterWhenFullyVisible();

  return (
    <div
      ref={ref}
      className={`${styles.showcase} ${entered ? styles.entered : ""}`}
      style={{ backgroundImage: `url("${cover.background}")` }}
      role="img"
      aria-label="Fastinvoice business report on a phone, with an industry selector and a cash memo panel"
    >
      <Image unoptimized className={`${styles.layer} ${styles.leftImage}`} src={cover.leftImage} width={362} height={478} alt="" />
      <Image unoptimized className={`${styles.layer} ${styles.rightTop}`} src={cover.rightTop} width={256} height={239} alt="" />
      <Image unoptimized className={`${styles.layer} ${styles.rightBottom}`} src={cover.rightBottom} width={265} height={160} alt="" />
    </div>
  );
}
