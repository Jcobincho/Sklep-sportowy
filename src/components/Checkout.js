import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';

const Checkout = ({ onOrderComplete, onCancel }) => {
  const { cart, totalPrice, clearCart } = useCart();
  const { addOrder } = useOrders();
  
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
    if (!address.street || !address.city || !address.zip) {
      alert("Proszę uzupełnić dane adresowe!");
      return;
    }

    const orderData = {
      items: cart,
      totalAmount: totalPrice,
      address: address
    };

    addOrder(orderData);
    
    clearCart();

    alert("Dziękujemy za zamówienie!");
    onOrderComplete();
  };

  const styles = {
    container: { maxWidth: '500px', margin: '20px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' },
    input: { display: 'block', width: '100%', padding: '10px', margin: '10px 0' },
    summary: { backgroundColor: '#f9f9f9', padding: '10px', marginBottom: '20px' },
    btnConfirm: { width: '100%', padding: '12px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer', fontSize: '1rem' },
    btnCancel: { width: '100%', padding: '10px', backgroundColor: '#dc3545', color: 'white', border: 'none', cursor: 'pointer', marginTop: '10px' }
  };

  return (
    <div style={styles.container}>
      <h2>Dostawa i Płatność</h2>
      
      <div style={styles.summary}>
        <h4>Podsumowanie:</h4>
        <p>Ilość przedmiotów: {cart.length}</p>
        <p>Do zapłaty: <strong>{totalPrice} PLN</strong></p>
      </div>

      <form onSubmit={handleSubmit}>
        <input name="street" placeholder="Ulica i numer" value={address.street} onChange={handleChange} style={styles.input} required />
        <input name="city" placeholder="Miasto" value={address.city} onChange={handleChange} style={styles.input} required />
        <input name="zip" placeholder="Kod pocztowy" value={address.zip} onChange={handleChange} style={styles.input} required />
        <input name="phone" placeholder="Numer telefonu" value={address.phone} onChange={handleChange} style={styles.input} />

        <button type="submit" style={styles.btnConfirm}>ZAMÓW (Zobowiązanie do zapłaty)</button>
        <button type="button" onClick={onCancel} style={styles.btnCancel}>Wróć do koszyka</button>
      </form>
    </div>
  );
};

export default Checkout;