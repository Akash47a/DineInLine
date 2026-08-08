import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './CartPanel.css';

export const CartPanel = ({ isDrawer = false, onCloseDrawer }) => {
  const { cart, updateQty, removeItem, clearCart, confirmOrder, cartSummary } = useCart();
  const navigate = useNavigate();

  const handleConfirmOrder = () => {
    const newOrder = confirmOrder();
    if (newOrder) {
      if (onCloseDrawer) onCloseDrawer();
      navigate('/confirm');
    }
  };

  return (
    <div className={`cart-panel-root ${isDrawer ? 'is-drawer' : 'is-sidebar'}`}>
      <div className="cart-panel-header">
        <div className="cart-header-title">
          <ShoppingBag size={20} className="header-icon" />
          <h3>Your Order Summary</h3>
        </div>
        {cart.length > 0 && (
          <button className="clear-btn" onClick={clearCart}>
            Clear
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart-view">
          <div className="empty-icon-box">
            <ShoppingBag size={36} color="var(--text-muted)" />
          </div>
          <h4>Your cart is empty</h4>
          <p>Browse menus from campus canteens and add your favorite food items!</p>
        </div>
      ) : (
        <>
          <div className="cart-items-scroll">
            {cart.map((item) => (
              <div key={item.id} className="cart-line-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                
                <div className="cart-item-info">
                  <span className="cart-item-name">{item.name}</span>
                  <span className="cart-item-unit-price">₹{item.price} each</span>
                </div>

                <div className="cart-qty-controls">
                  <button className="cart-qty-btn" onClick={() => updateQty(item.id, item.qty - 1)}>
                    <Minus size={12} />
                  </button>
                  <span className="cart-qty-num">{item.qty}</span>
                  <button className="cart-qty-btn" onClick={() => updateQty(item.id, item.qty + 1)}>
                    <Plus size={12} />
                  </button>
                </div>

                <div className="cart-line-total">
                  <span>₹{item.price * item.qty}</span>
                  <button className="remove-item-btn" onClick={() => removeItem(item.id)} title="Remove item">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-panel-footer">
            <div className="summary-bill-box">
              <div className="bill-row">
                <span>Subtotal ({cartSummary.itemCount} items)</span>
                <span>₹{cartSummary.subtotal}</span>
              </div>
              <div className="bill-row">
                <span>Campus Packaging & Taxes</span>
                <span>₹{cartSummary.taxes}</span>
              </div>
              <div className="bill-row grand-total-row">
                <span>Grand Total</span>
                <span className="grand-total-val">₹{cartSummary.grandTotal}</span>
              </div>
            </div>

            <div className="queue-free-banner">
              <Sparkles size={16} color="var(--primary)" />
              <span>Instant pickup token generated upon confirmation</span>
            </div>

            <button className="confirm-order-cta" onClick={handleConfirmOrder}>
              <span>Confirm Order & Get Token</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
