import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Ticket, Utensils, Sparkles } from 'lucide-react';
import { FOOD_COURTS, MENU_ITEMS } from '../data/foodCourts';
import { FoodCourtCard } from '../components/FoodCourtCard';
import { MenuItemCard } from '../components/MenuItemCard';
import './LandingPage.css';

export const LandingPage = () => {
  const popularItems = React.useMemo(() => {
    const courts = ['southern-foods', 'krishna-canteen', 'velans-cafe', 'chaat-khazana'];
    const selected = [];

    // Pick 1 to 2 random items from each canteen to ensure a rich mix
    courts.forEach((courtId) => {
      const itemsInCourt = MENU_ITEMS.filter((item) => item.foodCourtId === courtId);
      if (itemsInCourt.length > 0) {
        const shuffled = [...itemsInCourt].sort(() => 0.5 - Math.random());
        selected.push(...shuffled.slice(0, 2));
      }
    });

    // Shuffle final combined list
    return selected.sort(() => 0.5 - Math.random()).slice(0, 6);
  }, []);

  return (
    <div className="landing-page animate-fade">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} className="sparkle-icon" />
            <span>CAMPUS SNACKPASS APP</span>
          </div>

          <h1 className="hero-title">
            Skip the Queue. <br />
            <span className="text-orange">Order Before You Reach.</span>
          </h1>

          <p className="hero-subtitle">
            Browse live menus from 4 on-campus food courts, build your cart, get a digital token code, and collect your food without waiting in line!
          </p>

          <div className="hero-cta-group">
            <Link to="/home" className="cta-primary-btn">
              <span>Order Food Now</span>
              <ArrowRight size={18} />
            </Link>

            <Link to="/foodcourt/southern-foods" className="cta-secondary-btn">
              <Utensils size={18} />
              <span>Explore Southern Foods</span>
            </Link>
          </div>

          <div className="hero-stats-row">
            <div className="stat-item">
              <span className="stat-num">4</span>
              <span className="stat-lbl">Campus Canteens</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-num">20+</span>
              <span className="stat-lbl">Fresh Menu Dishes</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-num">0 mins</span>
              <span className="stat-lbl">Queue Waiting</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card-frame">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
              alt="Delicious Campus Food"
              className="hero-img"
            />
            <div className="floating-token-badge">
              <Ticket size={24} color="#E8541E" />
              <div>
                <span className="floating-label">INSTANT TOKEN</span>
                <span className="floating-code">DL-A4829X</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Food Courts Section */}
      <section className="landing-section">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">CAMPUS CANTEENS</span>
            <h2 className="section-heading">Browse Food Courts</h2>
          </div>
          <Link to="/home" className="view-all-link">
            <span>View All (4)</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="food-courts-grid">
          {FOOD_COURTS.map((fc) => (
            <FoodCourtCard key={fc.id} foodCourt={fc} />
          ))}
        </div>
      </section>

      {/* Hot Student Favorites */}
      <section className="landing-section">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">POPULAR DISHES</span>
            <h2 className="section-heading">Student Hot Favorites</h2>
          </div>
        </div>

        <div className="menu-items-grid">
          {popularItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* How it works banner */}
      <section className="how-it-works-banner">
        <h2 className="how-title">How DineInLine Works</h2>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-num">1</div>
            <h3>Select Canteen & Dish</h3>
            <p>Choose from Southern Foods, Krishna Canteen, Velan's Cafe, or Chaat Khazana.</p>
          </div>

          <div className="step-card">
            <div className="step-num">2</div>
            <h3>Build Cart & Confirm</h3>
            <p>Review running price totals and confirm your order in one click.</p>
          </div>

          <div className="step-card">
            <div className="step-num">3</div>
            <h3>Show Digital Token</h3>
            <p>Collect food at counter when your DL-XXXXXX token is called!</p>
          </div>
        </div>
      </section>
    </div>
  );
};
