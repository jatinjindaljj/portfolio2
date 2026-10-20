// ─── Edit your writings here ──────────────────────────────────────────────────
const WRITINGS_DATA = [
  {
    id: 1,
    title: "Writing skills to 10x your value as a designer",
    excerpt:
      "Most designers underestimate the power of words. Clear writing helps you sell your ideas, communicate decisions, and build trust with stakeholders — without a single meeting.",
    date: "March 2025",
    readTime: "5 min read",
    link: "#",
    tag: "Design Career",
  },
  {
    id: 2,
    title: "How Good Design Benefits a Business in Multiple Ways",
    excerpt:
      "Design is often seen as cosmetic. But when done right, it reduces support costs, increases conversion, builds brand loyalty, and accelerates growth. Here's the breakdown.",
    date: "January 2025",
    readTime: "7 min read",
    link: "#",
    tag: "Design Strategy",
  },
  {
    id: 3,
    title: "Systems Thinking — Solve the Problem, Not the Symptom",
    excerpt:
      "Fixing the symptom feels fast but creates more problems downstream. Systems thinking teaches you to map cause and effect loops and find the real lever to pull.",
    date: "November 2024",
    readTime: "6 min read",
    link: "#",
    tag: "Design Thinking",
  },
  {
    id: 4,
    title: "How to Design Immersive Experiences — A Guide for Product Owners",
    excerpt:
      "Immersion isn't about flashy animations. It's about flow, feedback, and removing friction until users lose track of time. This guide breaks down the principles behind it.",
    date: "September 2024",
    readTime: "8 min read",
    link: "#",
    tag: "UX Design",
  },
];
// ─────────────────────────────────────────────────────────────────────────────

import styles from "./Writings.module.css";

export default function Writings() {
  return (
    <section id="writings" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Writings</span>
          <h2 className={styles.title}>Thoughts on design &amp; craft</h2>
        </div>

        <div className={styles.list}>
          {WRITINGS_DATA.map((post, i) => (
            <a
              key={post.id}
              href={post.link}
              className={styles.card}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className={styles.cardLeft}>
                <span className={styles.tag}>{post.tag}</span>
                <h3 className={styles.cardTitle}>{post.title}</h3>
                <p className={styles.cardExcerpt}>{post.excerpt}</p>
              </div>

              <div className={styles.cardRight}>
                <div className={styles.meta}>
                  <span className={styles.date}>{post.date}</span>
                  <span className={styles.dot}>·</span>
                  <span className={styles.readTime}>{post.readTime}</span>
                </div>
                <span className={styles.arrow}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
