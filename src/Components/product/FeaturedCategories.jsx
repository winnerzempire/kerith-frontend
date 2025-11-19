import React from 'react';
import { useCategories } from '../../Hooks/useCategories';
import './FeaturedCategories.css';

const FeaturedCategories = () => {
  const { categories, loading } = useCategories();

  if (loading) return <div className="featured-categories">Loading...</div>;

  return (
    <section className="featured-categories">
      <div className="container">
        <div className="categories-row">
          {categories?.results?.map((category) => (
            <div key={category.id} className="category-item">
              <h4>{category.name.toUpperCase()}</h4>
              <p>{category.product_count} {category.product_count === 1 ? 'Product' : 'Products'}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
