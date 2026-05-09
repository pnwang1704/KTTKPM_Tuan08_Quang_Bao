import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartService } from '../services/cartService';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      fetchCart();
    }
  }, [user]);

  const fetchCart = async () => {
    try {
      const data = await cartService.getCart(user.id);
      setCart(data.items || []);
    } catch (err) {
      console.warn("Cart service unavailable, using local state.");
    }
  };

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setCart([]);
  };

  const addToCart = async (product) => {
    if (!user) return alert("Please sign the registry first.");
    
    try {
      await cartService.addToCart(user.id, product.id, 1);
      await fetchCart();
    } catch (err) {
      // Optimistic/Local fallback
      setCart(prev => [...prev, { product, quantity: 1, id: Date.now() }]);
    }
  };

  const totalPrice = cart.reduce((acc, item) => {
    const price = item.product?.price || item.price || 0;
    return acc + (price * (item.quantity || 1));
  }, 0);

  return (
    <CartContext.Provider value={{ cart, user, login, logout, addToCart, totalPrice, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
