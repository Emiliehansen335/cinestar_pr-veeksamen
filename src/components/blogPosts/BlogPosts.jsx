import styles from "./blogPosts.module.css"
import {  useFetchBlogs } from "../../hooks/useFetchBlogs"
import { useNavigate } from "react-router-dom"
import { useState } from "react";

const BlogPosts = () => {

    const navigate = useNavigate()
    
    const { blogs, error, isLoading } = useFetchBlogs()

    const [sortOrder, setSortOrder] =
      useState("newest"); /* opretter mit sort state */

    /* min funktion tjekker hvad min sort order er hvis newest skift til oldest og modsat */
    const toggleSortOrder = () => {
      setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"));
    };

    /* jeg sammenligner mine blogs created dato med sort() */
    const sortedBlogs = [...blogs].sort((a, b) => {
      /* laver min created om til dateA og B object */
      const dateA = new Date(a.created);
      const dateB = new Date(b.created);
      /* retunere A eller B kommer an på hvad der er det nyeste */
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });


    return (
      <section className={styles.blogContainer}>
        <div className={styles.sortWrapper}>
          <button onClick={toggleSortOrder} className={styles.sortButton}>
            {sortOrder === "newest" ? "Nyeste først" : "Ældste først"}
          </button>
        </div>
        <div className={styles.blogList}>
          {isLoading && <p>Indlæser blogs...</p>}
          {error && <p>Der opstod en fejl: {error}</p>}

          {!isLoading && !error && blogs.length === 0 && (
            <p>Ingen blogs tilgængelige.</p>
          )}

          {!isLoading &&
            !error &&
            sortedBlogs.map((blog) => (
              <div key={blog._id} className={styles.blogCard}>
                <img
                  src={blog.image}
                  alt={blog.title}
                  className={styles.blogImage}
                />
                <h3 className={styles.blogTitle}>{blog.title}</h3>
                <p className={styles.blogTeaser}>{blog.teaser}</p>
                <button
                  className={styles.readMoreBtn}
                  onClick={() => navigate(`/Blog/${blog._id}`)}
                >
                  LÆS MERE
                </button>
              </div>
            ))}
        </div>
      </section>
    );
}

export default BlogPosts
