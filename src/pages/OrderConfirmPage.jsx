import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { TokenDisplay } from '../components/TokenDisplay';
import './OrderConfirmPage.css';

export const OrderConfirmPage = () => {
  const { activeToken } = useCart();

  if (!activeToken) {
    return (
      <div className="no-order-page animate-fade">
        <ShoppingBag size={48} color="var(--text-muted)" />
        <h2>No Active Order Found</h2>
        <p>Please select your items from our campus canteens and confirm your cart.</p>
        <Link to="/home" className="browse-btn">
          <ArrowLeft size={16} />
          <span>Browse Food Courts</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="confirm-page-root">
      <TokenDisplay order={activeToken} />
    </div>
  );
};
