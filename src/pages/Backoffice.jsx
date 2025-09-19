import { useState } from "react";
import BlogCard from "../components/backofficeBlogs/blogCard";
import BlogForm from "../components/formBlog/formBlog";
import Header from "../components/Header/Header";
import { useFetchBlogs } from "../hooks/useFetchBlogtools";
import styles from "./backoffice.module.css";
import { useFetchTestimonials } from "../hooks/useFetchTestimonialtools";
import TestimonialForm from "../components/formTestimonial/formTestimonial";
import TestimonialCard from "../components/backofficeTestimonials/testimonialCard";

const BackOffice = () => {
      const { blogs, refetch, deleteBlog, error, isLoading } = useFetchBlogs();
      const [showForm, setShowForm] = useState(false);
      const [showTestimonialForm, setShowTestimonialForm] = useState(false);

      const handleAddBlog = () => {
        setShowForm(!showForm);
      };

      const handleDeleteBlog = async (BlogId) => {
        const result = await deleteBlog(BlogId);

        console.log(result);
      };

      const { testimonials, deleteTestimonial, refetch: refetchTestimonials } = useFetchTestimonials();

      const handleAddTestimonial = () => {
        setShowTestimonialForm(!showTestimonialForm);
      };

      const handleDeleteTestimonial = async (TestimonialId) => {
        const result = await deleteTestimonial(TestimonialId);

        console.log(result);
      };
  return (
    <div className={styles.backofficeContainer}>
      <div>
        <Header
          title="BLOG ARKIV"
          subTitle={<>Forside /</>}
          subTitle2={<>BLOG ARKIV</>}
          headerImg={"/images/studio.jpg"}
        />
      </div>
      <button className={styles.addButton} onClick={handleAddBlog}>
        Tilføj blog
      </button>

      {showForm && <BlogForm onBlogsCreated={refetch} />}
      <article className={styles.blogsContainer}>
        {blogs.map((blog) => (
          <BlogCard
            blog={blog}
            key={blog._id}
            onDelete={handleDeleteBlog}
            onRefetch={refetch}
            deleteBlog={deleteBlog}
          />
        ))}
      </article>

      <h1 className={styles.anmeldelser}>Anmeldelses oversigt</h1>

      <button className={styles.addButton} onClick={handleAddTestimonial}>
        Tilføj anmeldelse
      </button>

      {showTestimonialForm && (
        <TestimonialForm onTestimonialCreated={refetchTestimonials} />
      )}
      <article className={styles.blogsContainer}>
        {testimonials.map((testimonial) => (
          <TestimonialCard
            testimonial={testimonial}
            key={testimonial._id}
            onDelete={handleDeleteTestimonial}
            onRefetch={refetchTestimonials}
            deleteTestimonial={deleteTestimonial}
          />
        ))}
      </article>
    </div>
  );
};

export default BackOffice;
