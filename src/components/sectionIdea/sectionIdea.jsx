import styles from './sectionIdea.module.css';

const SectionIdea = () => {
  return (
    <section className={styles.ideaWrapper}>
      <div className={styles.ideaText}>
        <h1>HAR DU EN IDÉ I TANKERNE? LAD OS STARTE DIT PROJEKT SAMMEN </h1>
        <p>
            Cinestar Studio <br />
            +123-456-789 <br />
            helloawesomesite.com
        </p>
      </div>
      <div className={styles.ideatext2}>
    <div className={styles.text2}>
        <h2>FACEBOOK</h2>
        <h2>TWITTER</h2>
      </div>
    <div className={styles.text2}>
        <h2>LINKEDIN</h2>
        <h2>INSTAGRAM</h2>
      </div>
      <h2>
        YOUTUBE
      </h2>
        </div>
    </section>
  );
}
export default SectionIdea;