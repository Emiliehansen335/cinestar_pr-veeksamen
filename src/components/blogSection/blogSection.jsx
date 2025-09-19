import { useFetchBlogs } from "../../hooks/useFetchBlogs";
import styles from "./blogSection.module.css";

const BlogSection = () => {
  const { blogs, error, isLoading } = useFetchBlogs();

  // Find den nyeste blog (baseret på 'created'-dato)
  const newestBlog = blogs
    /* .sort sortere mine blogs efter den nyeste created */
    .sort((a, b) => new Date(b.created) - new Date(a.created))[0]; //[0] giver den første blog

  return (
    <section className={styles.blogContainer}>
      <div className={styles.blogTxt}>
        <h3 className={styles.orange}>BLOG</h3>
        <h2>VORES SENESTE BLOG</h2>
        <p>
          Hold dig opdateret med de seneste nyheder, indblik og historier fra
          Cinestar. Vi deler inspiration, tips og bag kulisserne fra vores
          spændende projekter og produktioner.
        </p>
      </div>
      <div className={styles.blogList}>
        {isLoading && <p>Indlæser blogs...</p>}
        {error && <p>Der opstod en fejl: {error}</p>}
        {!isLoading && !error && !newestBlog && (
          <p>Ingen blogs tilgængelige.</p>
        )}

        {!isLoading && !error && newestBlog && (
          <div key={newestBlog._id} className={styles.blogCard}>
            <img
              src={newestBlog.image}
              alt={newestBlog.title}
              className={styles.blogImage}
            />
            <h3 className={styles.blogTitle}>{newestBlog.title}</h3>
            <p className={styles.blogTeaser}>{newestBlog.teaser}</p>
            <div className={styles.blogDateWrapper}>
              <p className={styles.blogDate}>{newestBlog.created}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
