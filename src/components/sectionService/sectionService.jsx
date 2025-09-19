import { IoMdMusicalNote } from "react-icons/io";
import { BsCameraVideoFill } from "react-icons/bs";
import { FaPhotoVideo, FaFilm } from "react-icons/fa";
import styles from "./sectionService.module.css";

const SectionService = () => {
  return (
    <div className={styles.servicesContainer}>
        <div className={styles.wrappertext}>
          <h3>Service</h3>
          <h2>HVILKEN SERVICE TILBYDER VI?</h2>
        </div>

        <div className={styles.serviceItem}>
          <div className={styles.serviceItemWrapper}>
            <div>
              <p className={styles.icon}>
                <FaFilm />
              </p>
            </div>
            <div className={styles.text}>
              <h3>FILM PRODUKTION</h3>
              <p>
                Vi skaber professionelle filmproduktioner, der formidler dit
                budskab klart, engagerende og visuelt overbevisende.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.serviceItem}>
          <div className={styles.serviceItemWrapper}>
            <div>
              <p className={styles.icon}>
                <FaPhotoVideo />
              </p>
            </div>
            <div className={styles.text}>
              <h3>EN KREATIV RETNING</h3>
              <p>
                Vi sikrer en kreativ retning, der løfter dit projekt fra
                almindeligt til uforglemmeligt.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.serviceItem}>
          <div className={styles.serviceItemWrapper}>
            <div>
              <p className={styles.icon}>
                <BsCameraVideoFill />
              </p>
            </div>
            <div className={styles.text}>
              <h3>TV PRODUKTION</h3>
              <p>
                Vi leverer komplette løsninger inden for formatudvikling,
                optagelse og redigering.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.serviceItem}>
          <div className={styles.serviceItemWrapper}>
            <div>
              <p className={styles.icon}>
                <IoMdMusicalNote />
              </p>
            </div>
            <div className={styles.text}>
              <h3>MUSIK VIDEO</h3>
              <p>
                Lad din musik træde frem i et visuelt univers, der forstærker
                din lyd og dit budskab.
              </p>
            </div>
          </div>
        </div>
      </div>
  );
};

export default SectionService;
