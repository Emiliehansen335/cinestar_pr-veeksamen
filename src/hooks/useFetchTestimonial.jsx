import { useEffect, useState } from "react";

const useFetchTestimonial = () => {
    const [testimonials, setTestimonials] = useState([]);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const fetchTestimonials = async () => {
        setError(null);
        setIsLoading(true);

        try {
            const response = await fetch("http://localhost:3042/reviews");
            const data = await response.json();
            setTestimonials(data.data);
        } catch (error) {
            setError(error.message);
            console.error("Error fetching testimonials:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTestimonials();
    }, []);

    return {
        testimonials,
        fetchTestimonials,
        isLoading,
        error,
    };
};

export { useFetchTestimonial };
