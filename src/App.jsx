import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { HomePage } from './pages/HomePage';
import { FoodCourtPage } from './pages/FoodCourtPage';
import { CartPage } from './pages/CartPage';
import { OrderConfirmPage } from './pages/OrderConfirmPage';
import { AccountPage } from './pages/AccountPage';
import './styles/global.css';

const ToastNotifier = () => {
  const { toastMessage } = useCart();
  if (!toastMessage) return null;

  return (
    <div className="toast-notification animate-fade">
      <span>{toastMessage}</span>
    </div>
  );
};

export function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <CartProvider>
      <Router>
        <div className="app-container">
          <Navbar onSearchChange={setSearchQuery} searchValue={searchQuery} />
          
          <main className="main-content">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/home" element={<HomePage searchQuery={searchQuery} setSearchQuery={setSearchQuery} />} />
              <Route path="/foodcourt/:id" element={<FoodCourtPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/confirm" element={<OrderConfirmPage />} />
              <Route path="/account" element={<AccountPage />} />
            </Routes>
          </main>

          <ToastNotifier />
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
