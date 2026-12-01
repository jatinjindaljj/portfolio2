import styles from "./Projects.module.css";
import FleetRFShowcase from "./FleetRFShowcase";
import KarobuyShowcase from "./KarobuyShowcase";
import FastinvoiceShowcase from "./FastinvoiceShowcase";
import TWSShowcase from "./TWSShowcase";
import HumanaShowcase from "./HumanaShowcase";
import AnimatedProjectImage from "./AnimatedProjectImage";
import ProjectTitle from "./ProjectTitle";
import CaseStudyPreview from "./CaseStudyPreview";
import { projects } from "./projectData";

function ProjectCover({ cover }) {
  if (cover.kind === "fleetrf") return <FleetRFShowcase cover={cover} />;
  if (cover.kind === "karobuy") return <KarobuyShowcase cover={cover} />;
  if (cover.kind === "fastinvoice") return <FastinvoiceShowcase cover={cover} />;
  if (cover.kind === "tws") return <TWSShowcase cover={cover} />;
  if (cover.kind === "humana") return <HumanaShowcase cover={cover} />;
  return <AnimatedProjectImage src={cover.src} alt={cover.alt} />;
}

export default function Projects() {
  return (
    <section id="case-studies" className={styles.section} aria-labelledby="case-studies-title">
      <div className={styles.container}>
        <header className={styles.header} data-scroll-stop>
          <h2 id="case-studies-title" className={styles.title}>Case Studies</h2>
          <p>A deeper look at real projects, problems, and design solutions.</p>
        </header>

        <div className={styles.grid}>
          {projects.filter((project) => !project.hidden).map((project) => (
            <article key={project.id} className={styles.project} data-scroll-stop>
              <div className={`${styles.cover} ${["tws", "humana"].includes(project.cover.kind) ? styles.tallCover : styles.rowCover}`}>
                <CaseStudyPreview cover={project.cover}>
                  <ProjectCover cover={project.cover} />
                </CaseStudyPreview>
              </div>
              <div className={styles.copy}>
                <ProjectTitle title={project.displayTitle || project.title} href={project.caseStudyUrl} comingSoon={project.comingSoon} />
                {project.description && <p className={styles.description}>{project.description}</p>}
                {project.comingSoon && <span className={`${styles.comingSoon} ${styles.mobileComingSoon}`}>Coming soon</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
