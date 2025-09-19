import styles from "./faqSection.module.css"
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { useState } from "react";
import { useFetchFaq } from "../../hooks/useFetchFaq";


const FaqSection = () => {

const { faqs, isLoading, error } = useFetchFaq();
const [openIndex, setOpenIndex] = useState(null);

const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.txtWrapper}>
        <div>
          <h3 className={styles.orange}>OFTE STILLEDE SPØRGSMÅL</h3>
          <h2>DE MEST ALMINDELIGE SPØRGSMÅL, VI FÅR</h2>
        </div>
        <p>
          Her finder du svar på de spørgsmål, vi oftest bliver stillet om vores
          processer, tjenester og produktioner. Har du brug for yderligere
          information? Tøv ikke med at kontakte os!
        </p>
      </div>

      <div className={styles.accordionWrapper}>
        {isLoading && <p>Indlæser spørgsmål...</p>}
        {error && <p>Der opstod en fejl: {error}</p>}
        {!isLoading &&
          faqs.map((faq, index) => (
            <div
              key={faq._id}
              className={`${styles.accordionItem} ${
                openIndex === index ? styles.accordionActiveItem : ""
              }`}
            >
              <div className={styles.accordionContainer}>
                <button
                  className={`${styles.accordionButton} ${
                    openIndex === index ? styles.accordionActive : ""
                  }`}
                  onClick={() => toggleAccordion(index)}
                >
                  {/* Added uppercase styling to FAQ question text */}
                  <span className={styles.questionText}>{faq.question}</span>
                  {openIndex === index ? (
                    <IoIosArrowUp size={28} />
                  ) : (
                    <IoIosArrowDown size={28} />
                  )}
                </button>
              </div>
              {openIndex === index && (
                <div className={styles.accordionAnswer}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
};

export default FaqSection;
