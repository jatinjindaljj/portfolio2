"use client";
import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

export default function Hero() {
  const words = ["love,", "remember", "and", "get", "Excited", "about"];
  const headingRef = useRef(null);

  useEffect(() => {
    const spans = headingRef.current?.querySelectorAll("." + styles.word);
    spans?.forEach((span, i) => {
      span.style.animationDelay = `${0.6 + i * 0.12}s`;
    });
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      {/* decorative blobs */}
      <div className={styles.blob1} aria-hidden="true" />
      <div className={styles.blob2} aria-hidden="true" />
      <div className={styles.blob3} aria-hidden="true" />

      <div className={styles.container}>
        <p className={styles.greeting}>Hi,</p>
        <p className={styles.intro}>My name is</p>
        <h1 className={styles.name}>Jatin Jindal</h1>
        <p className={styles.tagline}>
          I love to build things that people will{" "}
          <span ref={headingRef} className={styles.highlights}>
            {words.map((w, i) => (
              <span key={i} className={styles.word}>
                {w}&nbsp;
              </span>
            ))}
          </span>
        </p>
        <a href="#moments" className={styles.cta} onClick={(e) => {
          e.preventDefault();
          document.querySelector("#moments")?.scrollIntoView({ behavior: "smooth" });
        }}>
          Welcome to my Portfolio
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
