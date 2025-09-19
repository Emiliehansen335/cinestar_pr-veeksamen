import { useState } from "react";
import styles from "./testimonialCard.module.css";
import TestimonialForm from "../formTestimonial/formTestimonial";
import { FaStar } from "react-icons/fa";

const TestimonialCard = ({ testimonial, onDelete, onRefetch, deleteTestimonial }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleEditClick = () => {
    setIsEditing(!isEditing);
  };

  const handleDelete = async (testimonialId) => {
    try {
      await onDelete(testimonialId); // Kald onDelete, som håndterer sletningen
    } catch (error) {
      console.error("Der opstod en fejl ved sletning:", error);
    }
  };

  return (
    <>
      {isEditing ? (
        <TestimonialForm
          onTestimonialCreated={onRefetch}
          isEditMode={true}
          id={testimonial?._id}
          onClose={() => setIsEditing(false)}
          initialData={testimonial}
        />
      ) : (
        <figure key={testimonial?._id} className={styles.testimonialCard}>
          <h2>Anmeldelser</h2>
          <p className={styles.description}>{testimonial?.name}</p>
          <p>{testimonial?.position}</p>
          <p>{testimonial?.text}</p>
          <p>{testimonial?.rating}</p>
          <p className={styles.star}>
            {[...Array(testimonial?.rating)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </p>
          <div className={styles.buttonContainer}>
            <button onClick={() => handleDelete(testimonial?._id)}>
              Slet anmeldelse
            </button>
            <button onClick={handleEditClick}>Redigér anmeldelse</button>
          </div>
        </figure>
      )}
    </>
  );
};

export default TestimonialCard;
