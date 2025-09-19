import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import styles from "./blogDetail.module.css"
import Header from "../Header/Header";

const BlogDetail = () => {
    const { id } = useParams(); /* henter "id" fra URL */
    const [blog, setBlog] = useState(null); /* min blog data */
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

     /* jeg fetcher min blog med det matchene id fra API'et */
    useEffect(() => {
     const fetchBlog = async () => {
      setIsLoading(true);
      try {
        console.log("Fetching blog with id:", id);
        const response = await fetch(`http://localhost:3042/blog/${id}`);
        const data = await response.json();
        console.log(data)
        setBlog(data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlog();
    }, [id]); /* kører igen hvis id ændre sig  */

    console.log(blog)
    if (isLoading) return <p>Indlæser retten...</p>;
    if (error) return <p>Fejl: {error}</p>;
    if (!blog) return <p>Ingen data fundet.</p>;

    return(
        <section className={styles.wrapper}>
            <Header
            title="BLOG ARKIV"
            subTitle={<> Forside / BLOG ARKIV / <span className={styles.orange}>BLOG</span></>}
            headerImg={"/images/studio.jpg"}
            />
            <div className={styles.blogDetailContainer}>
            <img
            src={blog.image}
            alt={blog.title}
            className={styles.blogDetailImage}
            />
            <div>
            <h3 className={styles.blogDetailTitle}>{blog.title}</h3>
            <p className={styles.blogCreatedTime}>{blog.created}</p>
            </div>
            <p className={styles.blogDetailDescription}>{blog.description}</p>
            </div>
        </section>
    )
}

export default BlogDetail