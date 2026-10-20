import styles from "./Projects.module.css";

// Add future project images to /public/projects and update the image path here.
const projects = [
  {
    title: "FLEETRF’s GCS(Ground control station)",
    image: "/projects/fleetrf-gcs.jpg",
    imageAlt: "FleetRF ground control station on a laptop with mobile mission screens",
    theme: "blue",
    panels: [
      {
        heading: "Case Studies",
        items: [
          "Designing order acceptence app for Indian kirana shopkeeper",
          "Designing the Karobuy seller side MVP app",
        ],
      },
      { heading: "Result", items: ["20% Increase", "2cr Worth"] },
    ],
  },
  {
    title: "Karobuy",
    image: "/projects/karobuy.jpg",
    imageAlt: "Karobuy mobile shopping and order summary app screens",
    theme: "green",
    panels: [
      {
        heading: "Case Studies",
        items: [
          "Designing order acceptence app for Indian kirana shopkeeper",
          "Designing the Karobuy seller side MVP app",
        ],
      },
      {
        heading: "Case Studies",
        items: [
          "Designing order acceptence app for Indian kirana shopkeeper",
          "Designing the Karobuy seller side MVP app",
        ],
      },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <h2 id="projects-title" className={styles.title}>Projects</h2>
      <div className={styles.list}>
        {projects.map((project) => (
          <article key={project.title} className={styles.project}>
            <h3 className={styles.projectTitle}>{project.title}</h3>
            <div className={styles.strip}>
              <img className={styles.projectImage} src={project.image} alt={project.imageAlt} loading="lazy" />
              {project.panels.map((panel, index) => (
                <div key={`${panel.heading}-${index}`} className={`${styles.infoPanel} ${styles[project.theme]}`}>
                  <h4>{panel.heading}</h4>
                  {panel.items.map((item) => <p key={item} className={styles.panelItem}>{item}</p>)}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
