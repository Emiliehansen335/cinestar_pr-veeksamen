import { useEffect, useState } from "react";

const useFetchTestimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Get all testimonials
  const fetchTestimonials = async () => {
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3042/reviews");
      const data = await response.json();
      setTestimonials(
        data.data.filter((testimonial) => testimonial && testimonial._id)
      );
    } catch (error) {
      setError("Der skete en fejl", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Create testimonial
  const createTestimonial = async (testimonialData) => {
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3042/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(testimonialData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Error creating testimonial:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Refetch
  const refetch = () => {
    fetchTestimonials();
  };

  // Update testimonian
  const updateTestimonial = async (productData) => {
    setIsLoading(true);

    try {
      const response = await fetch(`http://localhost:3042/review`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      return result;
    } catch (error) {
      console.error("Error updating testimonial:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Delete testimonial
  const deleteTestimonial = async (id) => {
    try {
      const response = await fetch(`http://localhost:3042/review/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log(data);

      if (data.status === "ok") {
        refetch();
      }

      return data;
    } catch (error) {
      console.error("Error deleting testimonial:", error);
      throw error;
    }
  };

  // Get by ID
  const fetchTestimonialById = async (id) => {
    try {
      const response = await fetch(`http://localhost:3042/review/${id}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error fetching testimonial by ID:", error);
      throw error;
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  return {
    testimonials,
    createTestimonial,
    deleteTestimonial,
    updateTestimonial,
    fetchTestimonialById,
    refetch,
    error,
    isLoading,
  };
};

export { useFetchTestimonials };
