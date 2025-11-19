import React from 'react';
import { useBrands } from '../../Hooks/useBrands';
import './Brands.css';

const Brands = () => {
  const { brands, loading, error } = useBrands();

  if (loading) return <p>Loading brands...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section className="brands-section">
      <h2>Our Brands</h2>
      <div className="brands-row">
        {brands.map((brand) => (
          <div key={brand.id} className="brand-item">
            <img src={brand.logo} alt={brand.name} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Brands;
