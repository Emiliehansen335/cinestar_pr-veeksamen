import styles from "./header.module.css";

const Header = ({ title, subTitle, subTitle2, headerImg }) => {
  return (
    <section
      className={styles.headerContainer}
      style={{
        backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.9), rgba(0,0,0,0)), url(${headerImg})`,
      }}
    >
      <header className={styles.header}>
        <div className={styles.headerTxt}>
          <h2>{title}</h2>
          <h1>{subTitle} <span className={styles.subTitle2}>{subTitle2}</span></h1>
        </div>
      </header>
    </section>
  );
};

export default Header;
