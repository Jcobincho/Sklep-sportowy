import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';

const OrderContext = createContext(null);

export const OrderProvider = ({ children }) => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (user) {
      const storageKey = `orders_${user.id}`;
      const storedOrders = localStorage.getItem(storageKey);
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders));
      } else {
        setOrders([]);
      }
    } else {
      setOrders([]);
    }
  }, [user]);

  const addOrder = (orderData) => {
    if (!user) return;

    const newOrder = {
      id: Date.now(), 
      date: new Date().toLocaleString(),
      userId: user.id,
      items: orderData.items,
      totalAmount: orderData.totalAmount,
      address: orderData.address
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    
    localStorage.setItem(`orders_${user.id}`, JSON.stringify(updatedOrders));
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => useContext(OrderContext);