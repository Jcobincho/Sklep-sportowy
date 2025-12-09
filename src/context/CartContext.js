import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (user) {
      const storageKey = `cart_${user.id}`;
      const storedCart = localStorage.getItem(storageKey);
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      } else {
        setCart([]); 
      }
    } else {
      setCart([]); 
    }
  }, [user]);

  useEffect(() => {
    if (user && user.id) {
      const storageKey = `cart_${user.id}`;
      localStorage.setItem(storageKey, JSON.stringify(cart));
    }
  }, [cart, user]);

  const clearCart = () => {
    setCart([]);
  };

  const addToCart = (product, quantity) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: quantity }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);