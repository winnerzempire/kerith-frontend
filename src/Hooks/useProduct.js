import { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import { apiUtils } from '../services/api';

const useProduct = (slug) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!slug) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        console.log(`🔄 useProduct: Fetching product with slug: ${slug}`);

        const response = await productAPI.getProductBySlug(slug);

        console.log('✅ useProduct: Product data received:', response);

        setProduct(response);
      } catch (err) {
        console.error('❌ useProduct: Error fetching product:', err);
        const formattedError = apiUtils.handleApiError(err);
        setError(formattedError);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  return { product, loading, error };
};

export default useProduct;
