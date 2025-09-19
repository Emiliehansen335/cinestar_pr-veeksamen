import { useEffect } from "react";
import styles from "./formBlog.module.css";
import { useForm } from "react-hook-form";
import { useFetchBlogs } from "../../hooks/useFetchBlogtools";

const BlogForm = ({ onBlogCreated, isEditMode, id }) => {
  const { createBlog, updateBlog, fetchBlogById } = useFetchBlogs();
  const { register, handleSubmit, setValue, watch } = useForm();

  const imagePreview = watch("imagePreview");

  // Når vi er i redigeringsmode, skal vi hente eksisterende produktdata
  useEffect(() => {
    if (isEditMode && id) {
      const loadBlogData = async () => {
        try {
          const response = await fetchBlogById(id);
          if (response) {
            // Udfyld formularen med eksisterende data
            setValue("title", response.title);
            setValue("teaser", response.teaser);
            setValue("description", response.description);
            setValue("imagePreview", response.image); // Forhåndsvisning af eksisterende billede
          }
        } catch (error) {
          console.error("Error fetching blog:", error);
        }
      };
      loadBlogData();
    }
  }, [id, isEditMode, setValue, fetchBlogById]);

  const onSubmit = async (data) => {
    const blogData = new FormData();

    blogData.append("title", data.title);
    blogData.append("description", data.description);
    blogData.append("teaser", data.teaser);

    if (data.selectedFile && data.selectedFile[0]) {
      blogData.append("image", data.selectedFile[0]);
    }

    try {
      let response;

      if (isEditMode && id) {
        blogData.append("id", id);
        response = await updateBlog(blogData);
      } else {
        response = await createBlog(blogData);
      }

      if (response && onBlogCreated) {
        onBlogCreated();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddImage = (event) => {
    const file = event.target.files[0];
    if (file) {
      const objUrl = window.URL.createObjectURL(file);
      setValue("imagePreview", objUrl);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <label htmlFor="title">Titel</label>
      <input
        className={styles.input}
        id="title"
        {...register("title", { required: true })}
      />

      <label htmlFor="description">Beskrivelse</label>
      <input
        className={styles.input}
        id="description"
        {...register("description")}
      />

      <label htmlFor="teaser">Teaser</label>
      <input className={styles.input} id="teaser" {...register("teaser")} />

      <label htmlFor="selectedFile">Billede</label>
      <input
        type="file"
        id="selectedFile"
        {...register("selectedFile")}
        onChange={handleAddImage}
      />

      {imagePreview && (
        <img src={imagePreview} alt="Preview" className={styles.previewImage} />
      )}

      <button type="submit">
        {isEditMode ? "Opdatér produkt" : "Tilføj produkt"}
      </button>
    </form>
  );
};

export default BlogForm;
