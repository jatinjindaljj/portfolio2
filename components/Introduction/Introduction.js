"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./Introduction.module.css";

const portfolioWord = "Portfolio";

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

    const welcomeHeading = welcomeLine.current;
    let welcomeObserver;
    let welcomeRevealed = false;
    const observeWelcome = () => {
      if (!welcomeHeading || welcomeRevealed) return;
      welcomeObserver?.disconnect();
      const bottomInset = window.innerHeight * 0.2;

      welcomeObserver = new IntersectionObserver((entries, observer) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        welcomeRevealed = true;
        reveal(entries);
        observer.disconnect();
      }, { rootMargin: `0px 0px -${bottomInset}px 0px` });

      welcomeObserver.observe(welcomeHeading);
    };
    observeWelcome();
    window.addEventListener("resize", observeWelcome);

    const centerObserver = new IntersectionObserver(
      (entries) => {
        reveal(entries);
      },
      { rootMargin: "-35% 0px -33% 0px", threshold: 0 }
    );
    revealPoints.current.forEach((point) => point && centerObserver.observe(point));

    return () => {
      introObserver.disconnect();
      welcomeObserver?.disconnect();
      window.removeEventListener("resize", observeWelcome);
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
                  <span className={styles.screenReaderText}>{portfolioWord}</span>
                  <span className={styles.portfolioBold} style={{ "--character-count": portfolioWord.length }} aria-hidden="true">
                    {Array.from(portfolioWord, (character, index) => (
                      <span
                        className={`${styles.portfolioCharacter} ${index === 1 ? styles.portfolioLetter : ""}`}
                        key={index}
                        style={{ "--character-index": index }}
                      >
                        {index === 1 ? (
                          <span className={styles.portfolioFace}>
                            <Image src="/branding/jatinsmarty.png" alt="" width={361} height={306} />
                          </span>
                        ) : character}
                      </span>
                    ))}
                  </span>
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
