import styles from "./sectionStudio.module.css";

const Studio = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.studioText}>
        <h3>CINESTAR STUDIO</h3>
        <h2>HAR DU EN IDE TIL DIT NÆSTE PROJEKT?</h2>
        <p>
          Lad os omsætte dine visioner til levende billeder, der fænger dit
          publikum. Hos os får du en professionel, kreativ proces fra
          idéudvikling til færdig produktion.
        </p>
      </div>
      <div className={styles.videoWrapper}>
        <img src="../../images/studio3.jpg" alt="" />
      </div>
      <div className={styles.studioText2}>
        <h2>TØV IKKE MED AT VÆLGE CINESTAR TIL DIT NÆSTE FILM <br />-PROJEKT</h2>
        <p>
          Hos Cinestar kombinerer vi vores passion for historiefortælling med et
          skarpt øje for detaljen. Med moderne udstyr og et erfarent team sikrer
          vi, at din produktion løfter sig fra skitse til strålende slutresultat
          – hver gang.
        </p>
      </div>
      <div className={styles.viewsWrapper}>
        <div className={styles.views}>
          <h3>250+</h3>
          <h4>FILM PRODUKTION</h4>
        </div>
        <div className={styles.views2}>
          <h3>78+</h3>
          <h4>MUSIK VIDEO</h4>
        </div>
      </div>
    </section>
  );
};

export default Studio;
