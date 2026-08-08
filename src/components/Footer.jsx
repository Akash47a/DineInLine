import React from 'react';
import { UtensilsCrossed, Heart, ShieldCheck, Zap, Phone } from 'lucide-react';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer-root">
      <div className="footer-container">
        <div className="footer-brand-col">
          <div className="footer-logo">
            <div className="footer-icon-box">
              <UtensilsCrossed size={18} />
            </div>
            <span>DineInLine</span>
          </div>
          <p className="footer-desc">
            Campus SnackPass — Skip long lines, order ahead from your favorite campus canteens, and pick up food with your digital token.
          </p>
        </div>

        <div className="footer-features">
          <div className="footer-feature-item">
            <Zap size={18} className="feat-icon" />
            <span>Zero Queue Time</span>
          </div>
          <div className="footer-feature-item">
            <ShieldCheck size={18} className="feat-icon" />
            <span>Direct Counter Pickup</span>
          </div>
          <div className="footer-feature-item">
            <Phone size={18} className="feat-icon" />
            <span>Campus Support Helpdesk</span>
          </div>
        </div>

        <div className="footer-bottom-row">
          <span>© 2026 DineInLine Inc. All rights reserved.</span>
          <span className="built-with">Built with <Heart size={14} fill="#E8541E" color="#E8541E" /> for Campus Students</span>
        </div>
      </div>
    </footer>
  );
};
