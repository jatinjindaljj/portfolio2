"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Introduction.module.css";

function IntroPhrase({ children, icon }) {
  return (
    <span className={styles.phrase}>
      {children}
      <span className={styles.phraseIcon} aria-hidden="true">{icon}</span>
    </span>
  );
}

const beats = [
  { id: "hello", lines: ["Hi,", "My name is"], emphasis: "Jatin Jindal" },
  {
    id: "purpose",
    lines: ["& I build things", "that people"],
    emphasis: (
      <>
        <IntroPhrase icon="❤️">love,</IntroPhrase>{" "}
        <IntroPhrase icon="🧠">remember,</IntroPhrase>{" "}
        <IntroPhrase icon="💃">and get excited about</IntroPhrase>
      </>
    ),
  },
  { id: "welcome", lines: [], emphasis: "Welcome to my Portfolio" },
];

export default function Introduction() {
  const [visible, setVisible] = useState(() => new Set());
  const panels = useRef([]);
  const revealPoints = useRef([]);
  const welcomeLine = useRef(null);

  useEffect(() => {
    const reveal = (entries) => {
      const newlyVisible = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target.dataset.beat);
      if (newlyVisible.length) setVisible((current) => new Set([...current, ...newlyVisible]));
    };

    const introObserver = new IntersectionObserver(reveal, { threshold: 0.3 });
    if (panels.current[0]) introObserver.observe(panels.current[0]);
    if (welcomeLine.current) introObserver.observe(welcomeLine.current);

    const centerObserver = new IntersectionObserver(
      (entries) => {
        reveal(entries);
      },
      { rootMargin: "-35% 0px -33% 0px", threshold: 0 }
    );
    revealPoints.current.forEach((point) => point && centerObserver.observe(point));

    return () => {
      introObserver.disconnect();
      centerObserver.disconnect();
    };
  }, []);

  return (
    <section id="introduction" className={styles.introduction} aria-label="Introduction">
      {beats.map((beat, index) => (
        <div
          className={`${styles.beat} ${visible.has(beat.id) ? styles.visible : ""}`}
          data-beat={beat.id}
          data-scroll-stop
          id={beat.id}
          key={beat.id}
          ref={(element) => { panels.current[index] = element; }}
        >
          <div className={styles.text}>
            {beat.lines.map((line) => <span className={styles.line} key={line}>{line}</span>)}
            <strong
              className={`${styles.line} ${styles.emphasis} ${beat.id === "welcome" ? styles.welcome : ""}`}
              ref={beat.id === "welcome" ? welcomeLine : undefined}
              data-beat={beat.id === "welcome" ? beat.id : undefined}
            >
              {beat.id === "hello" ? (
                <span className={styles.nameGlitch}>{beat.emphasis}</span>
              ) : beat.id === "welcome" ? (
                <>
                  <span className={styles.welcomePart}>Welcome to my</span>{" "}
                  <span className={`${styles.welcomePart} ${styles.portfolioBold}`}>Portfolio</span>
                </>
              ) : beat.emphasis}
            </strong>
            {beat.id === "purpose" && (
              <span
                className={styles.revealPoint}
                data-beat={beat.id}
                aria-hidden="true"
                ref={(element) => { revealPoints.current[index] = element; }}
              />
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
