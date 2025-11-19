import { useState, useEffect } from 'react';
import api from '../services/api';

export const useBrands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get('/brands/'); // adjust endpoint

        // check if response has 'results' key (pagination)
        if (response.data.results) {
          setBrands(response.data.results);
        } else {
          setBrands(response.data); // fallback
        }
      } catch (err) {
        setError('Failed to fetch brands');
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  return { brands, loading, error };
};
