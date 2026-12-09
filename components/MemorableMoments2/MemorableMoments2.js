"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import useDragToScroll from "../useDragToScroll";
import moments from "../MemorableMoments/moments.json";
import original from "../MemorableMoments/MemorableMoments.module.css";
import styles from "./MemorableMoments2.module.css";

const captions = {
  "/moments/desktop/MM_1.png": ["User testing", "Learning from users", "Watching, listening and learning from people as they put the design to the test."],
  "/moments/desktop/MM_2.png": ["Office party", "Good times with the team", "Taking a break from work to celebrate and spend time together."],
  "/moments/desktop/MM_3.png": ["Field visit", "Ahmedabad", "Out in Ahmedabad, gathering insights beyond the desk."],
  "/moments/desktop/MM_4.png": ["Field visit", "Babina", "A visit to Babina, learning from the people and places behind the work."],
  "/moments/desktop/MM_5.png": ["Field visit", "Uttarakhand", "Taking the work into the field and bringing back fresh perspectives from Uttarakhand."],
  "/moments/desktop/MM_6.png": ["Field visit", "Guwahati, Assam", "Exploring the context on the ground during a field visit to Guwahati."],
};

function MomentPhoto({ image, mobileImage, alt }) {
  const [status, setStatus] = useState("loading");

  return (
    <div className={styles.print} aria-busy={status === "loading"}>
      <div className={styles.photo}>
        {status !== "loaded" && (
          <div className={styles.photoStatus} role="status">
            {status === "loading" && <span className={styles.spinner} aria-hidden="true" />}
            <span>{status === "error" ? "Photo couldn't load. Please refresh to try again." : "Loading photo…"}</span>
          </div>
        )}
        <picture>
          <source media="(max-width: 700px)" srcSet={mobileImage || image} width={mobileImage ? 1038 : 1952} height={mobileImage ? 1402 : 1062} />
          <Image
            unoptimized
            src={image}
            width={1952}
            height={1062}
            alt={alt}
            className={status === "loaded" ? styles.photoLoaded : styles.photoPending}
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("error")}
          />
        </picture>
      </div>
    </div>
  );
}

export default function MemorableMoments() {
  const { isDragging, ...dragHandlers } = useDragToScroll(":scope > div");
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(null);
  const last = moments.length - 1;
  const direction = hover?.direction || 0;
  const showArrow = !isDragging && (direction < 0 ? active > 0 : direction > 0 && active < last);

  function moveBy(step) {
    const row = track.current;
    const target = row.children[active + step];
    if (!target) return;
    row.scrollTo({
      left: target.offsetLeft - row.firstElementChild.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function updatePosition(event) {
    const row = event.currentTarget;
    if (row.scrollLeft > 0 && row.scrollLeft >= row.scrollWidth - row.clientWidth - 1) {
      setActive(last);
      return;
    }
    const first = row.firstElementChild;
    const stride = row.children[1]?.offsetLeft - first.offsetLeft;
    if (stride) setActive(Math.max(0, Math.min(last, Math.round(row.scrollLeft / stride))));
  }

  return (
    <section id="moments" className={styles.section} aria-labelledby="moments-title">
      <header className={styles.header} data-scroll-stop>
        <h2 id="moments-title">Memorable Moments</h2>
        <p className={original.intro}>Before we move forward, a few memorable moments I want to share</p>
      </header>
      <div
        className={styles.track}
        ref={track}
        data-arrow={showArrow}
        data-dragging={isDragging}
        data-scroll-stop
        tabIndex={0}
        role="region"
        aria-label="Memorable Moments gallery"
        {...dragHandlers}
        onScroll={updatePosition}
        onPointerMove={(event) => {
          dragHandlers.onPointerMove(event);
          if (event.pointerType !== "mouse") return;
          const { left, width } = event.currentTarget.getBoundingClientRect();
          const position = (event.clientX - left) / width;
          const edge = position < 1 / 6 ? -1 : position > 5 / 6 ? 1 : 0;
          setHover(edge ? { direction: edge, x: event.clientX, y: event.clientY } : null);
        }}
        onPointerLeave={(event) => {
          dragHandlers.onPointerLeave(event);
          setHover(null);
        }}
        onClick={() => { if (showArrow) moveBy(direction); }}
      >
        {moments.map(({ image, mobileImage, mainHeading, alt }) => {
          const [category, title, caption] = captions[image] ?? ["Memories", mainHeading, ""];
          return (
            <div key={image} className={styles.entry}>
              <article className={styles.page}>
                <span className={styles.tag}>{category}</span>
                <h3>{title}</h3>
                <p>{caption}</p>
                <MomentPhoto image={image} mobileImage={mobileImage} alt={alt} />
              </article>
            </div>
          );
        })}
      </div>
      {showArrow && (
        <div className={original.arrowBubble} style={{ left: hover.x, top: hover.y }} aria-hidden="true">
          <svg viewBox="0 0 64 64" style={{ transform: direction < 0 ? "rotate(180deg)" : undefined }}>
            <path d="M15.5 32h33M31.5 12c0 9 6 17 17 20-11 3-17 11-17 20" />
          </svg>
        </div>
      )}
      <div className={original.controls} role="group" aria-label="Memorable moments navigation">
        <button type="button" disabled={active === 0} onClick={() => moveBy(-1)} aria-label="Previous moment">
          <svg className={styles.navigationArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5m7-7-7 7 7 7" />
          </svg>
        </button>
        <span aria-live="polite">{active + 1} / {moments.length}</span>
        <button type="button" disabled={active === last} onClick={() => moveBy(1)} aria-label="Next moment">
          <svg className={styles.navigationArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14m-7-7 7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
