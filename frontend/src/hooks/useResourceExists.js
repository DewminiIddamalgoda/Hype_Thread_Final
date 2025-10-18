import { useState, useEffect } from 'react';

/**
 * Custom hook to check if a resource (like a 3D model) exists
 * @param {string} url - The URL to check
 * @returns {object} - {exists, loading, error}
 */
export const useResourceExists = (url) => {
  const [state, setState] = useState({
    exists: null,
    loading: true,
    error: null
  });

  useEffect(() => {
    if (!url) {
      setState({ exists: false, loading: false, error: 'No URL provided' });
      return;
    }

    const checkResource = async () => {
      try {
        const response = await fetch(url, { method: 'HEAD' });
        setState({
          exists: response.ok,
          loading: false,
          error: response.ok ? null : `Resource not found: ${response.status}`
        });
      } catch (error) {
        setState({
          exists: false,
          loading: false,
          error: error.message
        });
      }
    };

    checkResource();
  }, [url]);

  return state;
};

export default useResourceExists;