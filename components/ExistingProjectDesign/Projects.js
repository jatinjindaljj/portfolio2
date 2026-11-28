import Image from "next/image";
import styles from "./Projects.module.css";
import ProjectStrip from "./ProjectStrip";
import FleetRFShowcase from "./FleetRFShowcase";
import KarobuyShowcase from "./KarobuyShowcase";
import TWSShowcase from "./TWSShowcase";
import AnimatedProjectImage from "./AnimatedProjectImage";
import { getProjectsWithImages } from "./projectData";

function ProjectCover({ cover }) {
  if (cover.kind === "fleetrf") return <FleetRFShowcase cover={cover} />;
  if (cover.kind === "karobuy") return <KarobuyShowcase cover={cover} />;
  if (cover.kind === "tws") return <TWSShowcase cover={cover} />;
  return <AnimatedProjectImage src={cover.src} alt={cover.alt} />;
}

function ProjectVideo({ video, projectTitle }) {
  return (
    <div className={styles.mediaFrame}>
      <video src={video.src} poster={video.poster} controls playsInline preload="metadata" aria-label={video.alt || `${projectTitle} video`} />
    </div>
  );
}

function ProjectImage({ image, folder, projectTitle }) {
  const { filename, dimensions } = image;
  const imageNumber = Number.parseInt(filename, 10);
  const aspectRatio = dimensions ? dimensions.width / dimensions.height : 1.88;

  return (
    <div className={`${styles.mediaFrame} ${styles.imageFrame}`} style={{ "--image-ratio": aspectRatio }}>
      <Image
        src={`/projects/${folder}/${filename}`}
        alt={`${projectTitle} image ${imageNumber}`}
        fill
        sizes="(max-width: 700px) 88vw, 60vw"
        unoptimized
      />
    </div>
  );
}

export default function Projects() {
  const projects = getProjectsWithImages();

  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <header data-scroll-stop>
        <h2 id="projects-title" className={styles.title}>Projects</h2>
      </header>
      <div className={styles.list}>
        {projects.map((project) => (
          <article
            key={project.id}
            data-scroll-stop
            className={`${styles.project} ${project.cover.kind === "tws" ? styles.twsProject : ""}`}
            style={{ "--cover-height-factor": 1 / (project.cover.aspectRatio || 1.88) }}
          >
            <h3 className={styles.projectTitle}>{project.title}</h3>
            <ProjectStrip>
              <ProjectCover cover={project.cover} />
              {project.panels.map((panel, index) => (
                <div key={`${panel.heading}-${index}`} className={`${styles.infoPanel} ${styles[project.theme]}`}>
                  <h4>{panel.heading}</h4>
                  {panel.items.map((item) => <p key={item} className={styles.panelItem}>{item}</p>)}
                </div>
              ))}
              {project.video?.src && <ProjectVideo video={project.video} projectTitle={project.title} />}
              {project.images.map((image) => (
                <ProjectImage key={image.filename} image={image} folder={project.folder} projectTitle={project.title} />
              ))}
            </ProjectStrip>
          </article>
        ))}
      </div>
    </section>
  );
}
