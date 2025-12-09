import React from 'react';
import { useOrders } from '../context/OrderContext';

const OrderHistory = () => {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return <div style={{ padding: '20px' }}>Nie masz jeszcze żadnych zamówień.</div>;
  }

  const styles = {
    container: { padding: '20px', maxWidth: '800px', margin: '0 auto' },
    orderCard: { border: '1px solid #ccc', borderRadius: '8px', padding: '15px', marginBottom: '20px', backgroundColor: '#fff' },
    header: { display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '10px' },
    itemRow: { display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#555' },
    address: { marginTop: '10px', fontSize: '0.85rem', color: '#777', fontStyle: 'italic' }
  };

  return (
    <div style={styles.container}>
      <h2>Twoje Zrealizowane Zamówienia</h2>
      {orders.map(order => (
        <div key={order.id} style={styles.orderCard}>
          <div style={styles.header}>
            <span><strong>Zamówienie #{order.id}</strong></span>
            <span>Data: {order.date}</span>
          </div>
          
          <div>
            {order.items.map((item, idx) => (
              <div key={idx} style={styles.itemRow}>
                <span>{item.quantity}x {item.name} ({item.image})</span>
                <span>{item.quantity * item.price} PLN</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '15px', fontWeight: 'bold', textAlign: 'right' }}>
            Razem: {order.totalAmount} PLN
          </div>

          <div style={styles.address}>
            Wysłano na: {order.address.street}, {order.address.zip} {order.address.city}
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderHistory;