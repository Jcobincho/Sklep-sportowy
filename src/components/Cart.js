import React from 'react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return <div style={{padding: '20px'}}>Twój koszyk jest pusty.</div>;
  }

  const styles = {
    container: { padding: '20px', borderLeft: '1px solid #eee', minWidth: '300px' },
    item: { display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ddd', padding: '10px 0' },
    total: { marginTop: '20px', fontSize: '1.2rem', fontWeight: 'bold', borderTop: '2px solid black', paddingTop: '10px' },
    removeBtn: { color: 'red', cursor: 'pointer', border: 'none', background: 'none', fontWeight: 'bold' }
  };

  return (
    <div style={styles.container}>
      <h2>Twój Koszyk</h2>
      {cart.map(item => (
        <div key={item.id} style={styles.item}>
          <div>
            <strong>{item.image} {item.name}</strong><br/>
            <small>{item.quantity} szt. x {item.price} PLN</small>
          </div>
          <div style={{textAlign: 'right'}}>
            <div>{item.quantity * item.price} PLN</div>
            <button onClick={() => removeFromCart(item.id)} style={styles.removeBtn}>Usuń</button>
          </div>
        </div>
      ))}
      
      <div style={styles.total}>
        Razem do zapłaty: {totalPrice} PLN
      </div>
    </div>
  );
};

export default Cart;