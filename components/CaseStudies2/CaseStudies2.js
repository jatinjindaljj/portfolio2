import FleetRFShowcase from "@/components/Projects/FleetRFShowcase";
import FastinvoiceShowcase from "@/components/Projects/FastinvoiceShowcase";
import TWSShowcase from "@/components/Projects/TWSShowcase";
import HumanaShowcase from "@/components/Projects/HumanaShowcase";
import { projects } from "@/components/Projects/projectData";
import styles from "./CaseStudies2.module.css";

const cards = [
  {
    id: "fleetrf",
    title: "FLEETRF’s GCS Mission creation Flow",
    Cover: FleetRFShowcase,
  },
  {
    id: "fastinvoice",
    title: "Designing the onboarding flow for an early stage startup",
    Cover: FastinvoiceShowcase,
  },
  {
    id: "tws",
    title: "Showing the accurate status of an electronic device to make critical decisions faster.",
    Cover: TWSShowcase,
  },
  {
    id: "humana",
    title: "Redesigning to increase Clarity and Simplicity",
    Cover: HumanaShowcase,
  },
];

// Independent card layout. Remove <CaseStudies2 /> from app/page.js to undo.
export default function CaseStudies2() {
  return (
    <section id="case-studies-2" className={styles.section} aria-labelledby="case-studies-2-title">
      <div className={styles.container}>
        <header className={styles.header} data-scroll-stop>
          <h2 id="case-studies-2-title">Case Studies 2</h2>
          <p>A deeper look at real projects, problems, and design solutions.</p>
        </header>
        <div className={styles.grid}>
          {cards.map((card) => {
            const project = projects.find((item) => item.id === card.id);
            const Cover = card.Cover;
            const Tag = project.caseStudyUrl ? "a" : "article";
            const isTall = card.id === "tws" || card.id === "humana";
            return (
              <Tag
                key={card.id}
                className={isTall ? `${styles.card} ${styles.tallCard}` : styles.card}
                href={project.caseStudyUrl || undefined}
                target={project.caseStudyUrl ? "_blank" : undefined}
                rel={project.caseStudyUrl ? "noopener noreferrer" : undefined}
                aria-labelledby={`case-study-2-${card.id}`}
                data-scroll-stop
              >
                <div className={isTall ? `${styles.cover} ${styles.tallCover}` : styles.cover}>
                  <Cover cover={project.cover} />
                </div>
                <div className={styles.copy}>
                  <h3 id={`case-study-2-${card.id}`}>{card.title}</h3>
                  <p>{project.description}</p>
                  {project.caseStudyUrl ? (
                    <span className={styles.linkIcon} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10" /></svg>
                    </span>
                  ) : (
                    <span className={styles.comingSoon}>Coming soon</span>
                  )}
                </div>
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}
