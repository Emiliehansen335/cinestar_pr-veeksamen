import styles from "./pageheader.module.css";

const PageHeader = ({ title, subtitle, text }) => {
  return (
    <section>
      <header className={styles.header}>
        <div className={styles.headerTxt}>
          <h3>{title}</h3>
          <h2>{subtitle}</h2>
          <h1>{text}</h1>
          <p>
            Vi skaber levende fortællinger, der fanger dit publikum. Fra idé til
            færdigt produkt leverer vi professionelle film- og tv-løsninger, der
            gør din historie uforglemmelig.
          </p>
        </div>
      </header>
      <div className={styles.imgContainer}>
        <img src="../../images/awards/award1.png" alt="header" />
        <img src="../../images/awards/award2.png" alt="header" />
        <img src="../../images/awards/award3.png" alt="header" />
      </div>
    </section>
  );
};

export default PageHeader;