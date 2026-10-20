// ─── Edit your moments here ───────────────────────────────────────────────────
const MOMENTS_DATA = [
  {
    id: 1,
    title: "Doing User Testing",
    subtitle: "The most Important & Fun part of my JOB",
    description:
      "Interacting with users to better understand the pain points and improve the overall experience of the software.",
    image: "https://picsum.photos/seed/moment1/600/420",
    tag: "User Research",
  },
  {
    id: 2,
    title: "Customer Interaction",
    subtitle: "Understanding real-world pain points",
    description:
      "Engaging directly with customers to uncover hidden friction and co-design better solutions.",
    image: "https://picsum.photos/seed/moment2/600/420",
    tag: "Discovery",
  },
  {
    id: 3,
    title: "Cross-team Collaboration",
    subtitle: "Aligning product, engineering & design",
    description:
      "Running workshops and design sprints that bring different perspectives together to ship great products.",
    image: "https://picsum.photos/seed/moment3/600/420",
    tag: "Collaboration",
  },
  {
    id: 4,
    title: "Rapid Prototyping",
    subtitle: "From idea to testable in hours",
    description:
      "Building clickable prototypes — and increasingly, real coded experiences — to validate ideas fast.",
    image: "https://picsum.photos/seed/moment4/600/420",
    tag: "Prototyping",
  },
];
// ─────────────────────────────────────────────────────────────────────────────

import styles from "./MemorableMoments.module.css";

export default function MemorableMoments() {
  return (
    <section id="moments" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Memorable Moments</span>
          <h2 className={styles.title}>
            Some memorable moments<br />I want to share
          </h2>
        </div>

        <div className={styles.grid}>
          {MOMENTS_DATA.map((moment, i) => (
            <article key={moment.id} className={styles.card} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className={styles.imageWrap}>
                <img
                  src={moment.image}
                  alt={moment.title}
                  className={styles.image}
                  loading="lazy"
                />
                <span className={styles.tag}>{moment.tag}</span>
              </div>
              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{moment.title}</h3>
                <p className={styles.cardSubtitle}>{moment.subtitle}</p>
                <p className={styles.cardDesc}>{moment.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
