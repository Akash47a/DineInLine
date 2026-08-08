import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { CartPanel } from '../components/CartPanel';
import { useCart } from '../context/CartContext';
import './CartPage.css';

export const CartPage = () => {
  const { cart } = useCart();

  return (
    <div className="cart-page-root animate-fade">
      <div className="cart-page-header-row">
        <Link to="/home" className="back-link">
          <ArrowLeft size={16} />
          <span>Back to Food Courts</span>
        </Link>
        <h1 className="cart-title">My Cart & Order Summary</h1>
      </div>

      <div className="cart-page-content">
        <CartPanel isDrawer={true} />
      </div>
    </div>
  );
};
