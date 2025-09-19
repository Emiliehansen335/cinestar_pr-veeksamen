import { useState } from "react";
import BlogForm from "../formBlog/formBlog";
import styles from "./blogCard.module.css";

const BlogCard = ({ blog, onDelete, onRefetch, deleteBlog }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleEditClick = () => {
    setIsEditing(!isEditing);
  };

  const handleDelete = async (blogId) => {
    try {
      await deleteBlog(blogId);

      onDelete(blogId); 
    } catch (error) {
      console.error("Der opstod en fejl ved sletning:", error);
    }
  };

  return (
    <>
      {isEditing ? (
        <BlogForm onBlogCreated={onRefetch} isEditMode={true} id={blog?._id} onClose={() => setIsEditing(true
        )} />
      ) : (
        <figure key={blog?._id} className={styles.blogCard}>
          <h2>{blog?.title}</h2>
          <p className={styles.description}>{blog?.description}</p>
          <p>{blog?.teaser}</p>
          {blog?.image && <img alt={blog?.title} src={blog.image} />}
          <div className={styles.buttonContainer}>
            <button onClick={() => handleDelete(blog?._id)}>Slet blog</button>
            <button onClick={handleEditClick}>Redigér blog</button>
          </div>
        </figure>
      )}
    </>
  );
};

export default BlogCard;
