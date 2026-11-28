"use client";

import { useEffect, useRef, useState } from "react";
import moments from "./moments.json";
import styles from "./MemorableMoments.module.css";
import useDragToScroll from "../useDragToScroll";

export default function MemorableMoments() {
  const { isDragging, ...dragHandlers } = useDragToScroll(":scope > * > *");
  const [ready, setReady] = useState(false);
  const [visibleCards, setVisibleCards] = useState(() => new Set());
  const [activeIndex, setActiveIndex] = useState(0);
  const [nextHover, setNextHover] = useState(false);
  const [previousHover, setPreviousHover] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const cards = useRef([]);
  const scroller = useRef(null);

  const showCard = (index) => {
    const firstCard = cards.current[0];
    const targetCard = cards.current[index];
    if (!firstCard || !targetCard) return;

    scroller.current?.scrollTo({
      left: targetCard.offsetLeft - firstCard.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
    setActiveIndex(index);
  };

  const updateActiveCard = () => {
    if (!scroller.current || cards.current.length !== moments.length || !cards.current.every(Boolean)) return;
    const firstCardLeft = cards.current[0].offsetLeft;
    const currentLeft = scroller.current.scrollLeft;
    const nearestIndex = cards.current.reduce((nearest, card, index) => {
      const currentDistance = Math.abs(card.offsetLeft - firstCardLeft - currentLeft);
      const nearestDistance = Math.abs(cards.current[nearest].offsetLeft - firstCardLeft - currentLeft);
      return currentDistance < nearestDistance ? index : nearest;
    }, 0);
    setActiveIndex(nearestIndex);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((entry) => entry.isIntersecting).map((entry) => Number(entry.target.dataset.card));
        if (entering.length) setVisibleCards((current) => new Set([...current, ...entering]));
      },
      { threshold: 0.2 }
    );

    cards.current.forEach((card) => card && observer.observe(card));
    setReady(true);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="moments" className={styles.section} aria-labelledby="moments-title">
      <header className={styles.header} data-scroll-stop>
        <h1 id="moments-title" className={styles.title}>Memorable Moments</h1>
        <p className={styles.intro}>Some Memorable moments I want to share</p>
      </header>

      <div className={styles.slider} data-scroll-stop>
        <div
          className={`${styles.scroller} ${isDragging ? styles.dragging : ""} ${nextHover && !isDragging && activeIndex < moments.length - 1 ? styles.nextCursor : ""} ${previousHover && !isDragging && activeIndex > 0 ? styles.previousCursor : ""}`}
          ref={scroller}
          onScroll={updateActiveCard}
          {...dragHandlers}
          onPointerMove={(event) => {
            dragHandlers.onPointerMove(event);
            if (event.pointerType === "mouse") setCursorPosition({ x: event.clientX, y: event.clientY });
            setNextHover(event.pointerType === "mouse" && event.clientX >= window.innerWidth * 5 / 6);
            setPreviousHover(event.pointerType === "mouse" && event.clientX <= window.innerWidth / 6);
          }}
          onPointerLeave={(event) => {
            dragHandlers.onPointerLeave(event);
            setNextHover(false);
            setPreviousHover(false);
          }}
          onClick={() => {
            if (nextHover && !isDragging && activeIndex < moments.length - 1) showCard(activeIndex + 1);
            if (previousHover && !isDragging && activeIndex > 0) showCard(activeIndex - 1);
          }}
        >
          <div className={styles.cards}>
            {moments.map(({ image, mainHeading, alt }, index) => (
              <article
                key={image}
                className={`${styles.card} ${styles.yellow} ${ready && !visibleCards.has(index) ? styles.pending : ""}`}
                data-card={index}
                ref={(element) => { cards.current[index] = element; }}
              >
                {mainHeading && <h2 className={styles.cardTitle}>{mainHeading}</h2>}
                <img className={styles.momentImage} src={image} alt={alt || mainHeading || "Memorable moment"} loading={index === 0 ? "eager" : "lazy"} />
              </article>
            ))}
          </div>
        </div>
        {!isDragging && ((nextHover && activeIndex < moments.length - 1) || (previousHover && activeIndex > 0)) && (
          <div className={styles.arrowBubble} style={{ left: cursorPosition.x, top: cursorPosition.y }} aria-hidden="true">
            <svg viewBox="0 0 64 64" style={{ transform: previousHover ? "rotate(180deg)" : undefined }}>
              <path d="M15.5 32h33M31.5 12c0 9 6 17 17 20-11 3-17 11-17 20" />
            </svg>
          </div>
        )}
        <div className={styles.controls} aria-label="Memorable moments navigation">
          <button type="button" onClick={() => showCard(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Previous moment">&larr;</button>
          <span aria-live="polite">{activeIndex + 1} / {moments.length}</span>
          <button type="button" onClick={() => showCard(activeIndex + 1)} disabled={activeIndex === moments.length - 1} aria-label="Next moment">&rarr;</button>
        </div>
      </div>
    </section>
  );
}
