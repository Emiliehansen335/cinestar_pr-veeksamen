import styles from "./footer.module.css";

const Footer = ({ title}) => {
  return (
    <header
      className={styles.header}
    >
      <img src="../../images/logo.png" alt="logo" />
      <h1>{title}</h1> 
    </header>
  );
};


export default Footer;
