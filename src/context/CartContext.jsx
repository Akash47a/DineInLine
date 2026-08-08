import React, { createContext, useContext, useReducer, useMemo, useState } from 'react';
import { generateToken } from '../utils/generateToken';
import { FOOD_COURTS } from '../data/foodCourts';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(i => i.id === action.payload.id);
      if (existingIndex > -1) {
        const updated = state.items.map((item, idx) => 
          idx === existingIndex ? { ...item, qty: item.qty + 1 } : item
        );
        return { ...state, items: updated };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, qty: 1 }]
      };
    }

    case 'UPDATE_QTY': {
      const { id, qty } = action.payload;
      if (qty <= 0) {
        return {
          ...state,
          items: state.items.filter(i => i.id !== id)
        };
      }
      return {
        ...state,
        items: state.items.map(i => i.id === id ? { ...i, qty } : i)
      };
    }

    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter(i => i.id !== action.payload)
      };
    }

    case 'CLEAR_CART': {
      return { ...state, items: [] };
    }

    case 'SET_ACTIVE_ORDER': {
      return {
        ...state,
        activeToken: action.payload,
        orders: [action.payload, ...state.orders]
      };
    }

    default:
      return state;
  }
};

const initialState = {
  items: [],
  activeToken: null,
  orders: []
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const addItem = (item) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
    showToast(`Added "${item.name}" to cart`);
  };

  const updateQty = (id, qty) => {
    dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  };

  const removeItem = (id) => {
    const item = state.items.find(i => i.id === id);
    dispatch({ type: 'REMOVE_ITEM', payload: id });
    if (item) showToast(`Removed "${item.name}"`);
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const confirmOrder = () => {
    if (state.items.length === 0) return null;

    const tokenCode = generateToken();
    const subtotal = state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const taxes = subtotal > 0 ? 10 : 0;
    const total = subtotal + taxes;

    // Determine main food court name from first item
    const firstItem = state.items[0];
    const foodCourt = FOOD_COURTS.find(fc => fc.id === firstItem?.foodCourtId);
    const foodCourtName = foodCourt ? foodCourt.name : 'Campus Canteen';
    const counterNum = (firstItem?.foodCourtId ? (firstItem.foodCourtId.length % 3) + 1 : 1);
    const counterNumber = `Counter #${counterNum}`;
    const pickupLocation = `${foodCourtName} (${counterNumber})`;

    const newOrder = {
      token: tokenCode,
      id: `ORD-${Date.now().toString().slice(-6)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toLocaleDateString(),
      items: [...state.items],
      subtotal,
      taxes,
      total,
      status: 'Preparing',
      estimatedTime: '10-15 mins',
      foodCourtId: firstItem?.foodCourtId || 'campus-canteen',
      foodCourtName,
      counterNumber,
      pickupLocation
    };

    dispatch({ type: 'SET_ACTIVE_ORDER', payload: newOrder });
    dispatch({ type: 'CLEAR_CART' });
    return newOrder;
  };

  // Derived calculations with useMemo
  const cartSummary = useMemo(() => {
    const subtotal = state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemCount = state.items.reduce((sum, item) => sum + item.qty, 0);
    const taxes = subtotal > 0 ? 10 : 0;
    const grandTotal = subtotal + taxes;

    return {
      subtotal,
      itemCount,
      taxes,
      grandTotal
    };
  }, [state.items]);

  return (
    <CartContext.Provider
      value={{
        cart: state.items,
        activeToken: state.activeToken,
        orders: state.orders,
        addItem,
        updateQty,
        removeItem,
        clearCart,
        confirmOrder,
        cartSummary,
        toastMessage
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
