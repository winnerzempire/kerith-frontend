import { useState, useEffect } from 'react';
import api from '../services/api';

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await api.get('/categories/');
        setCategories(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch categories');
        // For development, let's create some mock categories
        console.log('Using mock categories due to API error');
        setCategories([
          { id: 1, name: '3D Printers', slug: '3d-printers', product_count: 12 },
          { id: 2, name: 'Laser Printers', slug: 'laser-printers', product_count: 8 },
          { id: 3, name: 'Inkjet Printers', slug: 'inkjet-printers', product_count: 15 },
          { id: 4, name: 'Photo Printers', slug: 'photo-printers', product_count: 6 },
          { id: 5, name: 'All-in-One', slug: 'all-in-one', product_count: 10 }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading, error };
};

// Make sure this is a named export
export default useCategories;