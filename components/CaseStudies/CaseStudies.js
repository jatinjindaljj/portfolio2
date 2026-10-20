// ─── Edit your case studies here ──────────────────────────────────────────────
const CASE_STUDIES = [
  {
    id: 1,
    tag: "Case Study 01",
    title: "Designing order acceptance app for Indian kirana shopkeeper",
    description:
      "Kirana shops are the backbone of Indian retail, yet they lacked digital tools to manage incoming orders. I designed an intuitive order acceptance flow that simplified the entire process for non-tech-savvy shopkeepers.",
    result: { metric: "20%", label: "Increase in order acceptance rate" },
    process: ["User Research", "Competitive Analysis", "Wireframing", "Usability Testing"],
    image: "https://picsum.photos/seed/case1/600/700",
    link: "#",
  },
  {
    id: 2,
    tag: "Case Study 02",
    title: "Designing the Karobuy seller side MVP app",
    description:
      "Karobuy needed a seller-side experience that could onboard small businesses quickly and help them manage their storefront, inventory, and deliveries — all from a single mobile app.",
    result: { metric: "3x", label: "Faster seller onboarding" },
    process: ["Discovery", "Personas", "Prototype", "Iteration"],
    image: "https://picsum.photos/seed/case2/600/700",
    link: "#",
  },
];
// ─────────────────────────────────────────────────────────────────────────────

import styles from "./CaseStudies.module.css";

export default function CaseStudies() {
  return (
    <section id="case-studies" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>Case Studies</span>
          <h2 className={styles.title}>Deep dives into my design process</h2>
        </div>

        <div className={styles.list}>
          {CASE_STUDIES.map((cs, i) => (
            <article key={cs.id} className={`${styles.item} ${i % 2 !== 0 ? styles.reversed : ""}`}>
              <div className={styles.textCol}>
                <span className={styles.tag}>{cs.tag}</span>
                <h3 className={styles.csTitle}>{cs.title}</h3>
                <p className={styles.csDesc}>{cs.description}</p>

                <div className={styles.resultBox}>
                  <span className={styles.metric}>{cs.result.metric}</span>
                  <span className={styles.metricLabel}>{cs.result.label}</span>
                </div>

                <div className={styles.process}>
                  {cs.process.map((step) => (
                    <span key={step} className={styles.processStep}>{step}</span>
                  ))}
                </div>

                <a href={cs.link} className={styles.readMore}>
                  Read Case Study
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>

              <div className={styles.imageCol}>
                <div className={styles.imageFrame}>
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className={styles.image}
                    loading="lazy"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
