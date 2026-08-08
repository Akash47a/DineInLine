import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, UtensilsCrossed, Home, ChevronRight, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export const Navbar = ({ onSearchChange, searchValue = '' }) => {
  const { cartSummary } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const handleSearchInput = (e) => {
    if (onSearchChange) {
      onSearchChange(e.target.value);
    }
    if (location.pathname !== '/home' && !location.pathname.startsWith('/foodcourt/')) {
      navigate('/home');
    }
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand">
          <div className="brand-icon-wrapper">
            <UtensilsCrossed size={22} className="brand-icon" />
          </div>
          <div className="brand-text-group">
            <span className="brand-name">DineInLine</span>
            <span className="brand-tagline">SNACKPASS</span>
          </div>
        </Link>

        {/* Global Search Input */}
        <div className="navbar-search-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="navbar-search-input"
            placeholder="Search food courts, dishes, or categories..."
            value={searchValue}
            onChange={handleSearchInput}
          />
        </div>

        {/* Desktop Nav Links */}
        <nav className="navbar-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            <Home size={18} />
            <span>Home</span>
          </Link>
          
          <Link to="/home" className={`nav-link ${isActive('/home') || location.pathname.startsWith('/foodcourt/') ? 'active' : ''}`}>
            <UtensilsCrossed size={18} />
            <span>Food Courts</span>
          </Link>

          <Link to="/account" className={`nav-link ${isActive('/account') ? 'active' : ''}`}>
            <User size={18} />
            <span>Account</span>
          </Link>

          {/* Cart Icon & CTA */}
          <Link to="/cart" className="navbar-cart-btn">
            <div className="cart-icon-box">
              <ShoppingBag size={20} />
              {cartSummary.itemCount > 0 && (
                <span className="cart-badge-count">{cartSummary.itemCount}</span>
              )}
            </div>
            <div className="cart-btn-text">
              <span className="cart-label">Cart</span>
              <span className="cart-total-price">₹{cartSummary.grandTotal}</span>
            </div>
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-dropdown-menu animate-fade">
          <Link to="/" className="mobile-nav-item" onClick={() => setMobileMenuOpen(false)}>
            <Home size={18} />
            <span>Home</span>
          </Link>
          <Link to="/home" className="mobile-nav-item" onClick={() => setMobileMenuOpen(false)}>
            <UtensilsCrossed size={18} />
            <span>All Food Courts</span>
          </Link>
          <Link to="/cart" className="mobile-nav-item" onClick={() => setMobileMenuOpen(false)}>
            <ShoppingBag size={18} />
            <span>Cart ({cartSummary.itemCount} items - ₹{cartSummary.grandTotal})</span>
          </Link>
          <Link to="/account" className="mobile-nav-item" onClick={() => setMobileMenuOpen(false)}>
            <User size={18} />
            <span>My Account & Orders</span>
          </Link>
        </div>
      )}
    </header>
  );
};
