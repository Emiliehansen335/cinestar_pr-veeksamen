import styles from "./sectionContact.module.css";
import { useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import { useFetchContact } from "../../hooks/useFetchContact";

const SectionContact = () => {

   const [name, setName] = useState("");
   const [subject, setSubject] = useState("");
   const [description, setDescription] = useState("");
   const [showModal, setShowModal] = useState(false);
   const { createContact } = useFetchContact();

   const handleSubmitContact = async (event) => {
     event.preventDefault();

     try {
       //kalder på createContact for at sende info videre
       let response = await createContact({ name, subject, description });
       console.log("Tilmelding succesfuld:", response);
       setShowModal(true);
     } catch (error) {
       console.error("Fejl ved tilmelding:", error);
     }
   };

  return (
    <>
      <section className={styles.wrapper}>
        <div className={styles.ContactText}>
          <h3>KONTAKT</h3>
          <h2>TØV IKKE MED AT TAGE KONTAKT</h2>
          <p>
            Har du spørgsmål eller brug for mere information om vores tjenester
            og processer? Vores team står klar til at hjælpe dig. Kontakt os, og
            lad os tage en uforpligtende samtale om dine behov og idéer.
          </p>
        </div>
        <div className={styles.ContactText2}>
          <div className={styles.ContactItem}>
            <p className={styles.orange}>
              <FaPhoneAlt />
            </p>
            <p>+45 12 34 56 78</p>
          </div>
          <div className={styles.ContactItem}>
            <p className={styles.orange}>
              <FaLocationDot />
            </p>
            <p>Fotovej 66, 8456 Cineby</p>
          </div>
          <div className={styles.ContactItem}>
            <p className={styles.orange}>
              <IoMdMail />
            </p>
            <p> cinestar@production.dk</p>
          </div>
        </div>
      </section>

      <div className={styles.formContainer}>
        <form onSubmit={handleSubmitContact} className={styles.form}>
          {/* Navn */}
          <div className={styles.inputGroup}>
            <input
              placeholder="Navn"
              id="name"
              type="text"
              value={name}
              /* opdatere mit state */
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Emne */}
          <div className={styles.inputGroup}>
            <input
              placeholder="Emne"
              id="subject"
              type="text"
              value={subject}
              /* opdatere mit state */
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>

          {/* Beskrivelse */}
          <div className={styles.inputGroup}>
            <textarea
              placeholder="Besked"
              id="description"
              value={description}
              /* opdatere mit state */
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>
          {/* Fixed: Moved submit button inside form to trigger onSubmit handler and show modal */}
          <button className={styles.submitbtn} type="submit">
            Send Besked
          </button>
        </form>

        {showModal && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h2>Tak for din besked, {name}!</h2>
              <p>Vi vender tilbage hurtigst muligt.</p>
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
    </>
  );
};

export default SectionContact;
