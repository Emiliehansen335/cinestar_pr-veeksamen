import { useEffect, useState } from "react";

const useFetchBlogs = () => {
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

  // Create product
  const createBlog = async (productData) => {
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3042/blog", {
        method: "POST",
        body: productData,
      });

      if (response.status === "error") {
        throw new Error("Fejl ved oprettelse af ophold");
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Refetch
  const refetch = () => {
    fetchBlogs();
  };

  // Update product
  const updateBlog = async (productData) => {
    try {
      const response = await fetch(`http://localhost:3042/blog`, {
        method: "PUT",
        body: productData,
      });

      if (response.status === "error") {
        console.log("fejl");
      }

      const result = await response.json();

      return result;
    } catch (error) {
      console.log(error);
    }
  };

  // Delete product
  const deleteBlog = async (id) => {
    try {
      const response = await fetch(`http://localhost:3042/blog/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();
      console.log(data);

      if (data.status === "ok") {
        refetch();
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Get by ID
  const fetchBlogById = async (id) => {
    try {
      const response = await fetch(`http://localhost:3042/blog/${id}`);
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.log("fejl", error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return {
    blogs,
    createBlog,
    deleteBlog,
    updateBlog,
    fetchBlogById,
    refetch,
    error,
    isLoading,
  };
};

export { useFetchBlogs };
