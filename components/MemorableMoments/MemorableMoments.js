import styles from "./MemorableMoments.module.css";

export default function MemorableMoments() {
  return (
    <section className={styles.section} aria-labelledby="moments-title">
      <header className={styles.header}>
        <h1 id="moments-title" className={styles.title}>Memorable Moments</h1>
        <p className={styles.intro}>Some Memorable moments I want to share</p>
      </header>

      <div className={styles.scroller}>
        <div className={styles.cards}>
          <article className={`${styles.card} ${styles.yellow}`}>
            <h2 className={styles.cardTitle}>Doing User Testing(The most Important &amp; Fun part of my JOB)</h2>
            <p className={styles.cardDescription}>
              Interacting with our Users to better understand the Pain points to Improve the overall experience of our Software
            </p>
            <img
              className={styles.testingCollage}
              src="/moments/user-testing-collage.jpg"
              alt="Collage of user testing sessions with people trying software and field equipment"
            />
          </article>

          <article className={`${styles.card} ${styles.purple}`}>
            <h2 className={styles.cardTitle}>Doing User Testing(The most Important &amp; Fun part of my JOB)</h2>
            <p className={styles.cardDescription}>
              Customer Interaction to better understand the Pain points and Improve the overall experience
            </p>
            <div className={styles.teamCollage} aria-label="Team moments outdoors and together at an event" role="img">
              <img src="/moments/team-walk.jpg" alt="" />
              <img src="/moments/team-gathering.jpg" alt="" />
              <img className={styles.teamVisible} src="/moments/team-visible.jpg" alt="" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
