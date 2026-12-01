"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./SectionIndicator.module.css";

const sections = [
  { id: "introduction", label: "Introduction" },
  { id: "moments", label: "Memorable Moments" },
  { id: "why-me", label: "About Me" },
  { id: "case-studies", label: "Case Studies" },
  // { id: "case-studies-2", label: "Case Studies 2" },
  { id: "writings", label: "Articles" },
  { id: "gallery", label: "Design Gallery" },
  { id: "contact", label: "Let’s Connect" },
];

export default function SectionIndicator() {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState("introduction");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const revealed = useRef(false);
  const focusFirstLink = useRef(false);
  const closeTimerRef = useRef(null);

  function cancelDelayedClose() {
    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  }

  useEffect(() => () => clearTimeout(closeTimerRef.current), []);

  useEffect(() => {
    if (!open || !focusFirstLink.current) return;
    focusFirstLink.current = false;
    const timer = setTimeout(() => rootRef.current?.querySelector("a")?.focus(), 180);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    let frame;
    const update = () => {
      frame = undefined;
      const scrollRange = document.documentElement.scrollHeight - innerHeight;
      setScrollProgress(scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0);
      if (!revealed.current) {
        const welcomeLine = document.querySelector("#welcome strong");
        if (welcomeLine && welcomeLine.getBoundingClientRect().bottom <= 0) {
          revealed.current = true;
          setVisible(true);
        }
      }

      let next = sections[0].id;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= innerHeight * 0.3) {
          next = section.id;
        }
      }
      if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
        next = sections[sections.length - 1].id;
      }
      setActiveId((current) => current === next ? current : next);
    };

    const scheduleUpdate = () => {
      if (frame === undefined) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  if (!visible) return null;

  const navigate = (event, id) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    cancelDelayedClose();
    triggerRef.current?.focus({ preventScroll: true });
    setOpen(false);
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <nav
      ref={rootRef}
      className={`${styles.root} ${open ? styles.open : ""}`}
      style={{ "--line-count": sections.length, "--scroll-progress": scrollProgress }}
      aria-label="Page sections"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        cancelDelayedClose();
        setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        if (!rootRef.current?.contains(document.activeElement) || document.activeElement === triggerRef.current) {
          cancelDelayedClose();
          closeTimerRef.current = setTimeout(() => {
            closeTimerRef.current = null;
            setOpen(false);
          }, 180);
        }
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          cancelDelayedClose();
          setOpen(false);
        }
      }}
      onFocusCapture={cancelDelayedClose}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          cancelDelayedClose();
          triggerRef.current?.focus({ preventScroll: true });
          setOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        className={styles.trigger}
        type="button"
        aria-label={`Section navigation: ${sections.find((section) => section.id === activeId)?.label}`}
        aria-controls="section-indicator-menu"
        aria-expanded={open}
        onClick={() => {
          cancelDelayedClose();
          setOpen((current) => !current);
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown") return;
          event.preventDefault();
          if (open) {
            rootRef.current?.querySelector("a")?.focus();
            return;
          }
          focusFirstLink.current = true;
          setOpen(true);
        }}
      >
        {/* Original section lines, retained for now.
        {sections.map((section, index) => (
          <span
            key={section.id}
            className={`${styles.tick} ${section.id === activeId ? styles.activeTick : ""}`}
            style={{ "--line-delay": `${index * 40}ms` }}
            aria-hidden="true"
          />
        ))}
        */}
        {Array.from("UNEM").map((letter, index) => (
          <span
            key={letter}
            className={styles.menuLetter}
            style={{
              "--line-delay": `${index * 90}ms`,
            }}
            aria-hidden="true"
          >
            <span className={styles.menuGlyph}>{letter}</span>
          </span>
        ))}
      </button>

      <div className={styles.panelWrapper}>
        <ul className={styles.panel} id="section-indicator-menu" inert={open ? undefined : ""}>
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`${styles.link} ${section.id === activeId ? styles.activeLink : ""}`}
                aria-current={section.id === activeId ? "location" : undefined}
                onClick={(event) => navigate(event, section.id)}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
