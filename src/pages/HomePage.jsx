import React, { useState } from 'react';
import { UtensilsCrossed, Sparkles } from 'lucide-react';
import { FOOD_COURTS, MENU_ITEMS } from '../data/foodCourts';
import { FoodCourtCard } from '../components/FoodCourtCard';
import { MenuItemCard } from '../components/MenuItemCard';
import { CategoryFilter } from '../components/CategoryFilter';
import './HomePage.css';

export const HomePage = ({ searchQuery = '', setSearchQuery }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [localSearch, setLocalSearch] = useState('');

  const currentSearch = searchQuery || localSearch;

  const categoriesList = ['Dosa', 'Noodles', 'Biryani', 'Starters', 'Fresh Juice', 'Snacks', 'Chaat'];

  // Filter Food Courts based on search query
  const filteredCourts = FOOD_COURTS.filter((fc) => {
    const q = currentSearch.toLowerCase();
    return (
      fc.name.toLowerCase().includes(q) ||
      fc.tagline.toLowerCase().includes(q) ||
      fc.location.toLowerCase().includes(q) ||
      fc.categories.some(c => c.toLowerCase().includes(q))
    );
  });

  // Filter food items based on category AND search query
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = !currentSearch.trim() || (
      item.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
      item.description.toLowerCase().includes(currentSearch.toLowerCase()) ||
      item.category.toLowerCase().includes(currentSearch.toLowerCase())
    );
    return matchesCat && matchesSearch;
  });

  return (
    <div className="home-page animate-fade">
      {/* Page Header */}
      <div className="home-page-header">
        <div>
          <h1 className="page-main-title">Campus Food Courts</h1>
          <p className="page-main-desc">
            Select a canteen to browse live menus and order online with instant digital tokens
          </p>
        </div>
      </div>

      {/* Category Filter Chips */}
      <CategoryFilter
        categories={categoriesList}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {/* Food Courts Grid Section */}
      <section className="canteens-section">
        <h3 className="section-title-label">
          {currentSearch.trim() ? `Matching Canteens (${filteredCourts.length})` : 'All 4 Campus Food Courts'}
        </h3>

        {filteredCourts.length === 0 ? (
          <div className="no-results-box">
            <UtensilsCrossed size={40} color="var(--text-muted)" />
            <p>No food courts match "{currentSearch}"</p>
          </div>
        ) : (
          <div className="food-courts-grid-4">
            {filteredCourts.map((fc) => (
              <FoodCourtCard key={fc.id} foodCourt={fc} />
            ))}
          </div>
        )}
      </section>

      {/* Menu Items Grid Filtered */}
      <section className="filtered-items-section">
        <div className="items-section-header">
          <h3 className="section-title-label">
            {activeCategory === 'All' ? 'All Featured Dishes' : `${activeCategory} Menu Items`}
            <span className="items-count-badge">({filteredItems.length})</span>
          </h3>
        </div>

        {filteredItems.length === 0 ? (
          <div className="no-results-box">
            <p>No menu items found for category "{activeCategory}"</p>
          </div>
        ) : (
          <div className="items-2col-grid">
            {filteredItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
