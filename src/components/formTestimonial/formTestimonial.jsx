import { useEffect, useState } from "react";
import styles from "./formTestimonial.module.css";
import { useForm } from "react-hook-form";
import { useFetchTestimonials } from "../../hooks/useFetchTestimonialtools";


const TestimonialForm = ({ onTestimonialCreated, isEditMode, id, onClose, initialData }) => {
  const { createTestimonial, updateTestimonial, fetchTestimonialById } = useFetchTestimonials();
  const { register, handleSubmit, setValue, watch } = useForm();
  const [error, setError] = useState(null);

  const imagePreview = watch("imagePreview");

  // Når vi er i redigeringsmode, skal vi hente eksisterende produktdata
  useEffect(() => {
    if (isEditMode) {
      if (initialData) {
        // Udfyld formularen med eksisterende data fra initialData
        setValue("name", initialData.name);
        setValue("position", initialData.position);
        setValue("text", initialData.text);
        setValue("rating", initialData.rating);
      } else if (id) {
        const loadTestimonialData = async () => {
          try {
            const response = await fetchTestimonialById(id);
            if (response) {
              // Udfyld formularen med eksisterende data
              setValue("name", response.name);
              setValue("position", response.position);
              setValue("text", response.text);
              setValue("rating", response.rating);
            }
          } catch (error) {
            console.error("Error fetching testimonial:", error);
          }
        };
        loadTestimonialData();
      }
    }
  }, [id, isEditMode, setValue, fetchTestimonialById, initialData]);

  const onSubmit = async (data) => {
    const testimonialData = {
      name: data.name,
      position: data.position,
      text: data.text,
      rating: data.rating,
    };

    try {
      setError(null);
      let response;

      if (isEditMode && id) {
        response = await updateTestimonial(testimonialData, id);
      } else {
        response = await createTestimonial(testimonialData);
      }

      if (response && onTestimonialCreated) {
        onTestimonialCreated();
      }
      if (onClose) {
        onClose();
      }
    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <label htmlFor="name">Name</label>
      <input
        className={styles.input}
        id="name"
        {...register("name", { required: true })}
      />

      <label htmlFor="position">Position</label>
      <input
        className={styles.input}
        id="position"
        {...register("position")}
      />

      <label htmlFor="text">Teaser</label>
      <input className={styles.input} id="text" {...register("text")} />

      <label htmlFor="rating">Rating</label>
      <input className={styles.input} id="rating" {...register("rating")} />


      <button type="submit">
        {isEditMode ? "Opdatér testimonial" : "Tilføj testimonial"}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
};

export default TestimonialForm;
