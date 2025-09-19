import styles from "./sectionStory.module.css";

const SectionStory = () => {
  return (
    <>
      <section className={styles.wrapper}>
        <div className={styles.storyText}>
          <h3>HISTORIEN</h3>
          <h2>HISTORIEN BAG CINESTAR </h2>
          <p>
            Cinestar blev grundlagt med en passion for at fortælle historier,
            der fanger og bevæger sit publikum. Virksomheden begyndte som en
            lille uafhængig film- og tv-produktionsenhed med et klart fokus på
            originalt og visuelt engagerende indhold.
          </p>
        </div>
        <div className={styles.storyWrapper}>
          <div className={styles.storyText2}>
            <h2>DYASKARDINAL</h2>
            <h3>CEO AF CINESTAR</h3>
            <div />
            <img src="../../images/filming.jpg" alt="" />
          </div>
        </div>
      </section>
    </>
  );
};

export default SectionStory;
