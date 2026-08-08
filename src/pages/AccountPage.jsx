import React from 'react';
import { User, Ticket, Clock, CheckCircle, Mail, Phone, BookOpen, Shield } from 'lucide-react';
import { STUDENT_PROFILE } from '../data/foodCourts';
import { useCart } from '../context/CartContext';
import './AccountPage.css';

export const AccountPage = () => {
  const { orders } = useCart();

  return (
    <div className="account-page-root animate-fade">
      {/* Student Profile Card */}
      <div className="profile-card">
        <div className="avatar-box">
          <User size={36} color="#FFFFFF" />
        </div>

        <div className="profile-info-group">
          <div className="profile-header-line">
            <h2>{STUDENT_PROFILE.name}</h2>
            <span className="student-badge">Student Account</span>
          </div>

          <div className="profile-meta-grid">
            <div className="meta-cell">
              <BookOpen size={14} className="cell-icon" />
              <span>Roll No: <strong>{STUDENT_PROFILE.rollNumber}</strong></span>
            </div>
            <div className="meta-cell">
              <Mail size={14} className="cell-icon" />
              <span>{STUDENT_PROFILE.email}</span>
            </div>
            <div className="meta-cell">
              <Phone size={14} className="cell-icon" />
              <span>{STUDENT_PROFILE.phone}</span>
            </div>
            <div className="meta-cell">
              <Shield size={14} className="cell-icon" />
              <span>{STUDENT_PROFILE.department}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Orders & History */}
      <div className="orders-history-section">
        <h3 className="section-title-label">
          Order Tokens & History ({orders.length})
        </h3>

        {orders.length === 0 ? (
          <div className="empty-history-box">
            <Ticket size={36} color="var(--text-muted)" />
            <h4>No recent orders</h4>
            <p>Your collection tokens and past canteen orders will appear here.</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((ord) => (
              <div key={ord.id} className="history-order-card">
                <div className="history-card-header">
                  <div className="token-pill">
                    <Ticket size={16} />
                    <span>{ord.token}</span>
                  </div>
                  <div className="order-time-stamp">
                    <span>{ord.date} at {ord.timestamp}</span>
                  </div>
                </div>

                <div className="history-card-body">
                  <div className="items-line">
                    <strong>Items: </strong>
                    {ord.items.map(i => `${i.qty}x ${i.name}`).join(', ')}
                  </div>
                  <div className="total-line">
                    <span>Grand Total: <strong>₹{ord.total}</strong></span>
                  </div>
                </div>

                <div className="history-card-footer">
                  <span className="status-indicator">
                    <CheckCircle size={14} color="var(--success)" />
                    Token Active for Collection
                  </span>
                  <span className="pickup-counter-tag">
                    {ord.pickupLocation || (ord.foodCourtName ? `${ord.foodCourtName} (Counter #1)` : 'Counter #1')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
