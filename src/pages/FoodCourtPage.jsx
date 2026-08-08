import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, ArrowLeft, Clock } from 'lucide-react';
import { FOOD_COURTS, MENU_ITEMS } from '../data/foodCourts';
import { MenuItemCard } from '../components/MenuItemCard';
import { CartPanel } from '../components/CartPanel';
import './FoodCourtPage.css';

export const FoodCourtPage = () => {
  const { id } = useParams();
  const foodCourt = FOOD_COURTS.find((fc) => fc.id === id) || FOOD_COURTS[0];

  const [activeCategory, setActiveCategory] = useState('All');

  // Get items for this food court
  const foodCourtItems = MENU_ITEMS.filter((item) => item.foodCourtId === foodCourt.id);

  // Filter items by category
  const filteredItems = foodCourtItems.filter((item) => {
    return activeCategory === 'All' || item.category.toLowerCase() === activeCategory.toLowerCase();
  });

  const availableCategories = ['All', ...foodCourt.categories];

  return (
    <div className="food-court-page animate-fade">
      {/* Back Link */}
      <Link to="/home" className="back-link-btn">
        <ArrowLeft size={16} />
        <span>Back to All Canteens</span>
      </Link>

      {/* Canteen Hero Header */}
      <div className="canteen-hero-banner">
        <div className="canteen-banner-bg" style={{ backgroundImage: `url(${foodCourt.banner})` }}>
          <div className="banner-overlay"></div>
        </div>

        <div className="canteen-info-card">
          <div 
            className="canteen-initial-badge"
            style={{ backgroundColor: foodCourt.badgeBg, color: foodCourt.badgeColor }}
          >
            {foodCourt.badgeText}
          </div>

          <div className="canteen-details-group">
            <div className="title-rating-row">
              <h1 className="canteen-title">{foodCourt.name}</h1>
              <div className="canteen-rating-pill">
                <Star size={14} fill="#FFFFFF" color="#FFFFFF" />
                <span>{foodCourt.rating} ({foodCourt.reviewCount} ratings)</span>
              </div>
            </div>

            <p className="canteen-tagline">{foodCourt.tagline}</p>

            <div className="canteen-meta-row">
              <div className="meta-item">
                <MapPin size={15} className="meta-icon" />
                <span>Location: {foodCourt.location}</span>
              </div>
              <div className="meta-item">
                <Clock size={15} className="meta-icon" />
                <span>Preparation Time: 10-15 mins</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout Grid: Menu Items + Persistent Desktop Cart */}
      <div className="menu-layout-grid">
        <div className="menu-main-content">
          {/* Category Filter Chips */}
          <div className="filter-search-toolbar">
            <div className="categories-chips-container">
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  className={`canteen-cat-chip ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          <div className="dishes-grid">
            {filteredItems.length === 0 ? (
              <div className="no-dishes-found">
                <p>No dishes match your selected category.</p>
              </div>
            ) : (
              filteredItems.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))
            )}
          </div>
        </div>

        {/* Right Sidebar Desktop Persistent Cart */}
        <div className="desktop-cart-sidebar">
          <CartPanel isDrawer={false} />
        </div>
      </div>
    </div>
  );
};
