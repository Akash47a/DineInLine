import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import './FoodCourtCard.css';

export const FoodCourtCard = ({ foodCourt }) => {
  const {
    id,
    name,
    tagline,
    location,
    rating,
    reviewCount,
    badgeText,
    badgeColor,
    badgeBg,
    categories,
    image
  } = foodCourt;

  return (
    <div className="food-court-card">
      <div className="card-image-wrapper">
        <img src={image} alt={name} className="card-image" loading="lazy" />
        
        {/* Rating Pill */}
        <div className="rating-pill">
          <Star size={13} fill="#FFFFFF" color="#FFFFFF" />
          <span>{rating} ({reviewCount})</span>
        </div>

        {/* Circular Initial Logo Badge */}
        <div 
          className="court-logo-badge" 
          style={{ backgroundColor: badgeBg, color: badgeColor }}
        >
          {badgeText}
        </div>
      </div>

      <div className="card-body">
        <div className="card-header-row">
          <h3 className="court-name">{name}</h3>
        </div>

        <p className="court-tagline">{tagline}</p>

        <div className="court-location-row">
          <MapPin size={14} className="location-icon" />
          <span>{location}</span>
        </div>

        <div className="categories-chips">
          {categories.map((cat, idx) => (
            <span key={idx} className="category-chip">{cat}</span>
          ))}
        </div>

        <Link to={`/foodcourt/${id}`} className="explore-menu-btn">
          <span>Explore Menu</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};
