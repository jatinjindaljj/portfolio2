// ─── Edit your traits here ────────────────────────────────────────────────────
const TRAITS = [
  {
    id: 1,
    tag: "5+ Years",
    title: "Experience",
    description:
      "With over five years of experience, I have worked across different stages of the design process — from understanding user needs and defining product direction to creating, testing, and refining digital experiences. I have learned to balance user needs, business goals, and technical constraints while staying curious, practical, and open to feedback.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    id: 2,
    tag: "Great Collaborator",
    title: "Collaboration",
    description:
      "Collaboration is the ability to bring different people and perspectives together to solve a problem better and faster. I believe 1 + 1 can be 11 when people are properly aligned. I use my understanding of human psychology to communicate ideas and handle the ego, confusion and misalignment that naturally happen in teams.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 3,
    tag: "Prototyper",
    title: "Rapid Prototyping",
    description:
      "Rapid prototyping is about turning an idea into something testable as quickly as possible. I used to rely mostly on Figma. Now, in the vibe-coding era, I often directly code the experience and make it functional enough for users to try. It helps me test assumptions early, get feedback faster and improve before investing too much time.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    id: 4,
    tag: "First-Principle Thinker",
    title: "First-Principles Thinking",
    description:
      "First-principles thinking is about breaking a problem down to its fundamentals instead of solving it based on assumptions. I use it whenever I'm solving a complex issue — breaking the system into smaller parts, understanding what each part is actually supposed to do, and questioning the assumptions around it to find the real problem first.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
    ),
  },
];
// ─────────────────────────────────────────────────────────────────────────────

import styles from "./WhyMe.module.css";

export default function WhyMe() {
  return (
    <section id="why-me" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Why Me?</span>
          <h2 className={styles.title}>
            Here are some of the positive<br />points about me
          </h2>
        </div>

        <div className={styles.grid}>
          {TRAITS.map((trait, i) => (
            <article
              key={trait.id}
              className={styles.card}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className={styles.iconWrap}>{trait.icon}</div>
              <span className={styles.tag}>{trait.tag}</span>
              <h3 className={styles.cardTitle}>{trait.title}</h3>
              <p className={styles.cardDesc}>{trait.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
