import styles from "./subscribeBlog.module.css";
import { useState } from "react";
import { useFetchSubscribe } from "../../hooks/useFetchSubscribe";

const SubscriberForm = () => {
  const [email, setEmail] = useState("");
  const [showModal, setShowModal] = useState(false);
  const { createSubscriber } = useFetchSubscribe();

  const handleSubmitSubscriber = async (event) => {
    event.preventDefault();

    try {
      //kalder på createSubscriber for at sende info videre
      let response = await createSubscriber({ email });
      console.log("Tilmelding succesfuld:", response);
      setShowModal(true);
    } catch (error) {
      console.error("Fejl ved tilmelding:", error);
    }
  };

  return (
    <section>
      <div className={styles.formContainer}>
        <div className={styles.formTxt}>
          <h3>EN BLOG, DER KAN INSPIRERE OG HJÆLPE DIG</h3>
          <p>
            Få de nyeste opdateringer, tips og indsigter direkte i din indbakke.
            Vores blog deler viden, inspiration og historier, der kan hjælpe dig
            med at tage dine projekter til det næste niveau.
          </p>
        </div>
        <form onSubmit={handleSubmitSubscriber} className={styles.form}>
          {/* Email */}
          <div className={styles.inputGroup}>
            <input
              placeholder="Email"
              id="email"
              type="email"
              value={email}
              /* opdatere mit state */
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className={styles.btnWrapper}>
            <button className={styles.submitbtn} type="submit">
              TILMELD NU
            </button>
          </div>
        </form>

        {showModal && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h2>Tak for din tildmeldelse {email}!</h2>
              <button
                onClick={() => setShowModal(false)}
                className={styles.modalButton}
              >
                Luk
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SubscriberForm;
