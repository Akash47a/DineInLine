import React from 'react';
import './CategoryFilter.css';

export const CategoryFilter = ({ categories, activeCategory, onSelectCategory }) => {
  const allCategories = ['All', ...categories];

  return (
    <div className="category-filter-bar">
      <div className="chips-scroll-container">
        {allCategories.map((cat) => (
          <button
            key={cat}
            className={`filter-tab-chip ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => onSelectCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};
