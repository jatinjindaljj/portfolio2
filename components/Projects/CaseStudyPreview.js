"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CaseStudyPreview.module.css";

export default function CaseStudyPreview({ cover, children }) {
  const ref = useRef(null);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const images = [];
    const sources = [...new Set(Object.values(cover).filter(
      (value) => typeof value === "string" && /^(\/|https?:\/\/)/.test(value)
    ))];

    async function load() {
      try {
        await Promise.all(sources.map((src) => new Promise((resolve, reject) => {
          const image = new window.Image();
          images.push(image);
          image.onload = async () => {
            try {
              await image.decode();
              resolve();
            } catch (error) {
              reject(error);
            }
          };
          image.onerror = reject;
          image.src = src;
        })));
        if (!cancelled) setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    // Start nearby previews early without downloading every case study at once.
    let observer;
    if (window.IntersectionObserver) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        load();
      }, { rootMargin: "300px" });
      observer.observe(ref.current);
    } else {
      load();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      images.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [cover, attempt]);

  function retry() {
    setStatus("loading");
    setAttempt((current) => current + 1);
  }

  return (
    <div ref={ref} className={styles.preview} aria-busy={status === "loading"}>
      {status === "ready" ? children : (
        <div className={styles.placeholder} role="status">
          {status === "error" ? (
            <>
              <span>Couldn’t load this preview.</span>
              <button type="button" onClick={retry}>Try again</button>
            </>
          ) : (
            <>
              <span className={styles.spinner} aria-hidden="true" />
              <span>Loading preview…</span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
