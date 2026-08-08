import React from 'react';
import { Star, Plus, Minus, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FOOD_COURTS } from '../data/foodCourts';
import './MenuItemCard.css';

export const MenuItemCard = ({ item, showCanteenName = true }) => {
  const { cart, addItem, updateQty } = useCart();
  const { id, name, price, rating, reviewCount, description, image, foodCourtId } = item;

  const foodCourt = FOOD_COURTS.find(fc => fc.id === foodCourtId);
  const canteenName = foodCourt ? foodCourt.name : '';

  const cartItem = cart.find(c => c.id === id);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <div className="menu-item-card">
      <div className="item-image-col">
        <img src={image} alt={name} className="item-image" loading="lazy" />
        
        {/* ADD or Stepper Button */}
        <div className="add-btn-wrapper">
          {qty === 0 ? (
            <button className="add-item-btn" onClick={() => addItem(item)}>
              <span>ADD</span>
              <Plus size={14} />
            </button>
          ) : (
            <div className="qty-stepper">
              <button className="stepper-btn" onClick={() => updateQty(id, qty - 1)}>
                <Minus size={14} />
              </button>
              <span className="qty-val">{qty}</span>
              <button className="stepper-btn" onClick={() => updateQty(id, qty + 1)}>
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="item-details-col">
        <div className="item-header-row">
          {/* Veg badge */}
          <div className="veg-badge" title="Vegetarian">
            <span className="veg-dot"></span>
          </div>

          {/* Canteen Name Badge */}
          {showCanteenName && canteenName && (
            <span className="canteen-name-badge">
              <Store size={11} className="canteen-icon" />
              {canteenName}
            </span>
          )}

          {/* Rating */}
          <div className="item-rating">
            <Star size={12} fill="#4CAF50" color="#4CAF50" />
            <span>{rating}</span>
            {reviewCount && <span className="review-count">({reviewCount})</span>}
          </div>
        </div>

        <h4 className="item-name">{name}</h4>
        <div className="item-price">₹{price}</div>
        <p className="item-desc">{description}</p>
      </div>
    </div>
  );
};
