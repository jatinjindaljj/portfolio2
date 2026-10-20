"use client";
import { useState } from "react";
import styles from "./DesignGallery.module.css";

// ─── Edit your gallery images here ────────────────────────────────────────────
const GALLERY_IMAGES = [
  { id: 1, src: "https://picsum.photos/seed/ui1/600/800",  alt: "Mobile app dashboard UI",        span: "tall" },
  { id: 2, src: "https://picsum.photos/seed/ui2/800/500",  alt: "E-commerce product page",        span: "wide" },
  { id: 3, src: "https://picsum.photos/seed/ui3/500/500",  alt: "Settings screen design",         span: "" },
  { id: 4, src: "https://picsum.photos/seed/ui4/500/700",  alt: "Onboarding flow screens",        span: "tall" },
  { id: 5, src: "https://picsum.photos/seed/ui5/800/500",  alt: "Analytics dashboard",            span: "wide" },
  { id: 6, src: "https://picsum.photos/seed/ui6/500/500",  alt: "Social feed UI",                 span: "" },
  { id: 7, src: "https://picsum.photos/seed/ui7/600/600",  alt: "Checkout flow design",           span: "" },
  { id: 8, src: "https://picsum.photos/seed/ui8/800/600",  alt: "Ground control station UI",      span: "wide" },
];
// ─────────────────────────────────────────────────────────────────────────────

export default function DesignGallery() {
  const [lightbox, setLightbox] = useState(null);

  const handleOpen = (img) => setLightbox(img);
  const handleClose = () => setLightbox(null);

  return (
    <section id="gallery" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Design Gallery</span>
          <h2 className={styles.title}>
            Some of the most UIs<br />you will ever see
          </h2>
        </div>

        <div className={styles.grid}>
          {GALLERY_IMAGES.map((img) => (
            <button
              key={img.id}
              id={`gallery-item-${img.id}`}
              className={`${styles.item} ${img.span === "tall" ? styles.tall : ""} ${img.span === "wide" ? styles.wide : ""}`}
              onClick={() => handleOpen(img)}
              aria-label={`Open ${img.alt}`}
            >
              <img src={img.src} alt={img.alt} className={styles.image} loading="lazy" />
              <div className={styles.overlay}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className={styles.lightboxBackdrop} onClick={handleClose} role="dialog" aria-modal="true" aria-label="Image lightbox">
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.alt} className={styles.lightboxImage} />
            <p className={styles.lightboxCaption}>{lightbox.alt}</p>
            <button id="lightbox-close-btn" className={styles.closeBtn} onClick={handleClose} aria-label="Close lightbox">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
