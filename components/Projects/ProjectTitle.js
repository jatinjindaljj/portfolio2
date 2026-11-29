import styles from "./Projects.module.css";

export default function ProjectTitle({ title, href, comingSoon }) {
  const lastSpace = title.lastIndexOf(" ");
  const content = (
    <>
      <span className={`${styles.titleText} ${comingSoon ? styles.unavailableTitle : ""}`}>
        {title.slice(0, lastSpace + 1)}
        <span className={styles.titleEnding}>
          {title.slice(lastSpace + 1)}
          {href && (
            <svg className={styles.titleArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 19 19 5M7 5h12v12" />
            </svg>
          )}
        </span>
      </span>
      {comingSoon && <span className={styles.comingSoon}>Coming soon</span>}
    </>
  );

  return (
    <h3 className={styles.projectTitle}>
      {href ? (
        <a className={styles.projectLink} href={href} target="_blank" rel="noopener noreferrer">{content}</a>
      ) : content}
    </h3>
  );
}
