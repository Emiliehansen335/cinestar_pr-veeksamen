import { useEffect, useState } from "react";

const useFetchFaq = () => {
    const [faqs, setFaqs] = useState([]);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const fetchFaqs = async () => {
        setError(null);
        setIsLoading(true);

        try {
            const response = await fetch("http://localhost:3042/faqs");
            const data = await response.json();
            setFaqs(data.data);
        } catch (error) {
            setError(error.message);
            console.error("Error fetching testimonials:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchFaqs();
    }, []);

    return {
        faqs,
        fetchFaqs,
        isLoading,
        error,
    };
};

export { useFetchFaq };
