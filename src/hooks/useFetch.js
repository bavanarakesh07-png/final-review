import { useState, useEffect } from 'react';

/**
 * Custom hook for fetching data from APIs
 * @param {string} url - The API endpoint URL
 * @param {Object} options - Fetch options
 * @returns {Object} { data, loading, error, refetch }
 */
const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to refetch data
  const refetch = async () => {
    setLoading(true);
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const result = await response.json();
      setData(result);
      setError(null);
    } catch (err) {
      setError(err.message || 'An error occurred while fetching data');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Only fetch if URL is provided
    if (url) {
      refetch();
    }
  }, [url]);

  return { data, loading, error, refetch };
};

export default useFetch;