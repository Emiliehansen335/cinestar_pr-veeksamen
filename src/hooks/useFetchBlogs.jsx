import { useEffect, useState } from "react";

const useFetchBlogs= () => {
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Get all products
  const fetchBlogs = async () => {
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3042/blogs");
      const data = await response.json();
      setBlogs(data.data.filter(blog => blog && blog._id));
    } catch (error) {
      setError("Der skete en fejl", error);
    } finally {
      setIsLoading(false);
    }
  };


  useEffect(() => {
    fetchBlogs();
  }, []);

  console.log(blogs)

  return {
    blogs,
    error,
    isLoading,
  };
};

export { useFetchBlogs };
