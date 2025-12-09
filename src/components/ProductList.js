import React, { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductItem = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product, parseInt(quantity));
    setQuantity(1);
    alert(`Dodano ${quantity} szt. ${product.name} do koszyka!`);
  };

  const styles = {
    card: {
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '15px',
      margin: '10px',
      width: '200px',
      textAlign: 'center',
      backgroundColor: 'white',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    },
    img: { fontSize: '3rem', marginBottom: '10px' },
    price: { fontWeight: 'bold', color: '#28a745', fontSize: '1.2rem' },
    input: { width: '50px', padding: '5px', textAlign: 'center', marginRight: '5px' },
    btn: { padding: '5px 10px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }
  };

  return (
    <div style={styles.card}>
      <div style={styles.img}>{product.image}</div>
      <h3>{product.name}</h3>
      <p style={{color: '#666'}}>{product.category}</p>
      <p style={styles.price}>{product.price} PLN</p>
      
      <div style={{marginTop: '10px'}}>
        <input 
          type="number" 
          min="1" 
          value={quantity} 
          onChange={(e) => setQuantity(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleAdd} style={styles.btn}>Do koszyka</button>
      </div>
    </div>
  );
};

const ProductList = () => {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {products.map(p => (
        <ProductItem key={p.id} product={p} />
      ))}
    </div>
  );
};

export default ProductList;