"use client";
import styles from "./Footer.module.css";

export default function Footer() {
  const handleTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Jatin Jindal. All rights reserved.
        </p>
        <a href="#hero" id="back-to-top-btn" className={styles.backTop} onClick={handleTop} aria-label="Back to top">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 15l-6-6-6 6" />
          </svg>
          Back to top
        </a>
      </div>
    </footer>
  );
}
