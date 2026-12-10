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
  const [open, setOpen] = useState(false);
  const [hintRequest, setHintRequest] = useState({ id: 0, source: null });
  const [hinting, setHinting] = useState(false);
  const [entranceSettled, setEntranceSettled] = useState(false);
  const [menuClicks, setMenuClicks] = useState(0);
  const menuClicksRef = useRef(0);
  const hintsDismissed = menuClicks >= 2;
  const handledHint = useRef(0);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const revealed = useRef(false);
  const focusFirstLink = useRef(false);
  const closeTimerRef = useRef(null);

  function cancelDelayedClose() {
    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  }

  function recordMenuClick() {
    // Dismiss hints for this page visit only; replay them after a reload.
    const clicks = Math.min(2, menuClicksRef.current + 1);
    menuClicksRef.current = clicks;
    setMenuClicks(clicks);
    if (clicks >= 2) setHinting(false);
  }

  useEffect(() => () => clearTimeout(closeTimerRef.current), []);

  useEffect(() => {
    if (!visible) return;
    const gallery = document.getElementById("gallery");
    const root = rootRef.current;
    const panel = root?.querySelector("ul");
    if (!gallery || !root || !panel) return;
    let frame;
    const update = () => {
      frame = undefined;
      // Reserve room for the expanded menu so it stays above the footer too.
      const halfHeight = Math.max(triggerRef.current?.offsetHeight || 0, panel.offsetHeight) / 2;
      const offset = Math.min(0, gallery.getBoundingClientRect().bottom - 16 - innerHeight / 2 - halfHeight);
      root.style.setProperty("--menu-offset", `${offset}px`);
    };
    const scheduleUpdate = () => {
      if (frame === undefined) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(gallery);
    observer.observe(panel);
    observer.observe(root);
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const settleWithoutMotion = () => {
      if (motion.matches) setEntranceSettled(true);
    };
    settleWithoutMotion();
    motion.addEventListener("change", settleWithoutMotion);
    return () => motion.removeEventListener("change", settleWithoutMotion);
  }, [visible]);

  useEffect(() => {
    if (!entranceSettled || hintsDismissed) return;
    // Start the hint only after the final line's original entrance has ended.
    const timer = setTimeout(() => setHintRequest((value) => value.id ? value : { id: 1, source: "entrance" }), 300);
    return () => clearTimeout(timer);
  }, [entranceSettled, hintsDismissed]);

  useEffect(() => {
    // The once-per-visit midpoint reminder also runs after two menu clicks.
    const dismissed = hintsDismissed && hintRequest.source !== "midpoint";
    if (open || dismissed) {
      setHinting(false);
      return;
    }
    if (!entranceSettled || !hintRequest.id || handledHint.current === hintRequest.id) return;
    handledHint.current = hintRequest.id;
    setHinting(true);
    const timer = setTimeout(() => setHinting(false), 2400);
    return () => clearTimeout(timer);
  }, [hintRequest, open, entranceSettled, hintsDismissed]);

  useEffect(() => {
    if (!open || !focusFirstLink.current) return;
    focusFirstLink.current = false;
    const timer = setTimeout(() => rootRef.current?.querySelector("a")?.focus(), 180);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    let frame;
    let bottomReached = false;
    let midpointReached = false;
    const update = () => {
      frame = undefined;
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
      const scrollableHeight = document.documentElement.scrollHeight - innerHeight;
      const bottomDistance = scrollableHeight - window.scrollY;
      const midpointJustReached = revealed.current && !midpointReached && scrollableHeight > 0 && window.scrollY >= scrollableHeight / 2;
      if (midpointJustReached) {
        midpointReached = true;
        setHintRequest((value) => ({ id: value.id + 1, source: "midpoint" }));
      }
      if (bottomDistance <= 2) {
        next = sections[sections.length - 1].id;
        if (revealed.current && !bottomReached) {
          bottomReached = true;
          if (!midpointJustReached && menuClicksRef.current < 2) {
            setHintRequest((value) => ({ id: value.id + 1, source: "bottom" }));
          }
        }
      } else if (bottomDistance > 120) {
        bottomReached = false;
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
    recordMenuClick();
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
      style={{ "--line-count": sections.length }}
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
        className={`${styles.trigger} ${hinting ? styles.hinting : ""}`}
        type="button"
        aria-label={`Section navigation: ${sections.find((section) => section.id === activeId)?.label}`}
        aria-controls="section-indicator-menu"
        aria-expanded={open}
        onClick={() => {
          recordMenuClick();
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
        <span className={`${styles.lines} ${entranceSettled ? styles.settledLines : ""}`} aria-hidden="true">
        {sections.map((section, index) => (
          <span
            key={section.id}
            className={`${styles.tick} ${section.id === activeId ? styles.activeTick : ""}`}
            style={{ "--line-delay": `${index * 40}ms` }}
            onAnimationEnd={(event) => {
              if (index === sections.length - 1 && event.animationName.includes("lineEnter")) {
                setEntranceSettled(true);
              }
            }}
            aria-hidden="true"
          />
        ))}
        </span>
        <span className={styles.menuLabel} aria-hidden="true">MENU</span>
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
