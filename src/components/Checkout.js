import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';

const validateAddress = (address) => {
  if (!address.street.trim()) return "Pole 'Ulica' jest wymagane.";
  if (!address.city.trim()) return "Pole 'Miasto' jest wymagane.";
  if (!address.zip.trim()) return "Pole 'Kod pocztowy' jest wymagane.";

  return null;
};

const useCheckoutProcess = (onOrderComplete) => {
  const { cart, totalPrice, clearCart } = useCart();
  const { addOrder } = useOrders();
  
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const processOrder = (address) => {
    const validationError = validateAddress(address);
    if (validationError) {
      setStatus({ type: 'error', message: validationError });
      return;
    }

    
    const orderData = {
      items: cart,
      totalAmount: totalPrice,
      address: address
    };

    try {
      addOrder(orderData);
      clearCart();
      
      setStatus({ type: 'success', message: 'Dziękujemy! Zamówienie zostało przyjęte.' });
      
      setTimeout(() => {
        onOrderComplete();
      }, 2000);
      
    } catch (error) {
      setStatus({ type: 'error', message: 'Wystąpił błąd podczas składania zamówienia.' });
    }
  };

  return {
    cartStats: { count: cart.length, total: totalPrice },
    status,
    processOrder
  };
};

const Checkout = ({ onOrderComplete, onCancel }) => {
  const { cartStats, status, processOrder } = useCheckoutProcess(onOrderComplete);
  
  const [address, setAddress] = useState({
    street: '',
    city: '',
    zip: '',
    phone: ''
  });

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    processOrder(address);
  };

  const styles = {
    container: { maxWidth: '500px', margin: '20px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' },
    input: { display: 'block', width: '100%', padding: '10px', margin: '10px 0', boxSizing: 'border-box' },
    summary: { backgroundColor: '#f9f9f9', padding: '10px', marginBottom: '20px' },
    btnConfirm: { width: '100%', padding: '12px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer', fontSize: '1rem', marginTop: '10px' },
    btnCancel: { width: '100%', padding: '10px', backgroundColor: '#dc3545', color: 'white', border: 'none', cursor: 'pointer', marginTop: '10px' },
    messageBox: (type) => ({
      padding: '10px',
      marginBottom: '15px',
      borderRadius: '4px',
      backgroundColor: type === 'error' ? '#f8d7da' : '#d4edda',
      color: type === 'error' ? '#721c24' : '#155724',
      border: `1px solid ${type === 'error' ? '#f5c6cb' : '#c3e6cb'}`
    })
  };

  if (status.type === 'success') {
    return (
      <div style={styles.container}>
        <div style={styles.messageBox('success')}>
          <h3>✅ Sukces!</h3>
          <p>{status.message}</p>
          <small>Zostaniesz przekierowany do historii zamówień...</small>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>Dostawa i Płatność</h2>
      
      {status.type === 'error' && (
        <div style={styles.messageBox('error')}>
          {status.message}
        </div>
      )}

      <div style={styles.summary}>
        <h4>Podsumowanie:</h4>
        <p>Ilość przedmiotów: {cartStats.count}</p>
        <p>Do zapłaty: <strong>{cartStats.total} PLN</strong></p>
      </div>

      <form onSubmit={handleSubmit}>
        <input 
          name="street" 
          placeholder="Ulica i numer" 
          value={address.street} 
          onChange={handleChange} 
          style={styles.input} 
        />
        <input 
          name="city" 
          placeholder="Miasto" 
          value={address.city} 
          onChange={handleChange} 
          style={styles.input} 
        />
        <input 
          name="zip" 
          placeholder="Kod pocztowy" 
          value={address.zip} 
          onChange={handleChange} 
          style={styles.input} 
        />
        <input 
          name="phone" 
          placeholder="Numer telefonu" 
          value={address.phone} 
          onChange={handleChange} 
          style={styles.input} 
        />

        <button type="submit" style={styles.btnConfirm}>ZAMÓW (Zobowiązanie do zapłaty)</button>
        <button type="button" onClick={onCancel} style={styles.btnCancel}>Wróć do koszyka</button>
      </form>
    </div>
  );
};

export default Checkout;