import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, MapPin, Receipt, ArrowLeft, Ticket } from 'lucide-react';
import confetti from 'canvas-confetti';
import './TokenDisplay.css';

export const TokenDisplay = ({ order }) => {
  useEffect(() => {
    // Trigger confetti celebration on load
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Confetti effect triggered');
    }
  }, []);

  if (!order) return null;

  const { token, id, timestamp, items, total, estimatedTime, pickupLocation, foodCourtName } = order;
  const displayLocation = pickupLocation || (foodCourtName ? `${foodCourtName} (Counter #1)` : 'Express Counter #1');

  return (
    <div className="token-display-card animate-fade">
      <div className="token-header-banner">
        <div className="success-icon-box">
          <CheckCircle2 size={42} className="check-icon" />
        </div>
        <h2>Order Confirmed!</h2>
        <p>Show your digital token at the pickup counter when your code is called.</p>
      </div>

      {/* Main Token Badge */}
      <div className="token-code-box">
        <span className="token-label">YOUR COLLECTION TOKEN</span>
        <div className="token-value-wrapper">
          <Ticket size={28} className="token-ticket-icon" />
          <h1 className="token-code-text">{token}</h1>
        </div>
        <span className="token-sub-info">Order Ref: #{id} • Placed at {timestamp}</span>
      </div>

      {/* Status Details Grid */}
      <div className="status-grid">
        <div className="status-card">
          <Clock size={20} className="status-icon orange" />
          <div>
            <span className="status-card-label">Estimated Wait</span>
            <span className="status-card-val">{estimatedTime}</span>
          </div>
        </div>

        <div className="status-card">
          <MapPin size={20} className="status-icon green" />
          <div>
            <span className="status-card-label">Pickup Location</span>
            <span className="status-card-val">{displayLocation}</span>
          </div>
        </div>
      </div>

      {/* Item Summary List */}
      <div className="order-items-summary">
        <h4>Ordered Items ({items.length})</h4>
        <div className="items-summary-list">
          {items.map((item, idx) => (
            <div key={idx} className="summary-item-row">
              <span>{item.qty}x {item.name}</span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}
        </div>
        <div className="summary-total-row">
          <span>Total Paid</span>
          <span>₹{total}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="token-actions-row">
        <button className="receipt-btn" onClick={() => window.print()}>
          <Receipt size={16} />
          <span>Print Receipt</span>
        </button>

        <Link to="/home" className="home-btn">
          <ArrowLeft size={16} />
          <span>Back to Food Courts</span>
        </Link>
      </div>
    </div>
  );
};
