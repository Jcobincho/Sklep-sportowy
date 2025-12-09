import React, { useState } from 'react';
import './App.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import { OrderProvider } from './context/OrderContext'; 

import Navbar from './components/Navbar';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Checkout from './components/Checkout'; 
import OrderHistory from './components/OrderHistory'; 

const UserMenu = ({ setView, currentView }) => {
  const styles = {
    bar: { padding: '10px', backgroundColor: '#f0f0f0', display: 'flex', gap: '20px', justifyContent: 'center' },
    btn: (isActive) => ({
      padding: '8px 16px',
      border: 'none',
      backgroundColor: isActive ? '#007bff' : 'transparent',
      color: isActive ? 'white' : 'black',
      cursor: 'pointer',
      borderRadius: '20px',
      fontWeight: 'bold'
    })
  };

  return (
    <div style={styles.bar}>
      <button onClick={() => setView('shop')} style={styles.btn(currentView === 'shop')}>
        🛍️ Sklep
      </button>
      <button onClick={() => setView('orders')} style={styles.btn(currentView === 'orders')}>
        📦 Moje Zamówienia
      </button>
    </div>
  );
};

const MainContent = () => {
  const { user } = useAuth();
  const { cart } = useCart();
  const [isRegistering, setIsRegistering] = useState(false);
  
  const [view, setView] = useState('shop');

  const goToCheckout = () => {
    if (cart.length > 0) {
      setView('checkout');
    } else {
      alert("Koszyk jest pusty!");
    }
  };

  if (!user) {
    return isRegistering ? (
      <RegisterForm switchToLogin={() => setIsRegistering(false)} />
    ) : (
      <LoginForm switchToRegister={() => setIsRegistering(true)} />
    );
  }

  return (
    <div>
      <UserMenu setView={setView} currentView={view} />
      
      {view === 'shop' && (
        <div style={{ display: 'flex', marginTop: '20px' }}>
          <div style={{ flex: 3 }}>
            <ProductList />
          </div>
          <div style={{ flex: 1, backgroundColor: '#f9f9f9', borderLeft: '1px solid #ddd' }}>
            
            <Cart />
            <div style={{padding: '0 20px 20px 20px'}}>
               <button 
                 onClick={goToCheckout}
                 style={{width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer', display: cart.length > 0 ? 'block' : 'none'}}
               >
                 Przejdź do kasy
               </button>
            </div>
          </div>
        </div>
      )}

      {view === 'checkout' && (
        <Checkout 
          onOrderComplete={() => setView('orders')}
          onCancel={() => setView('shop')} 
        />
      )}

      {view === 'orders' && (
        <OrderHistory />
      )}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <OrderProvider>
          <div className="App">
            <Navbar />
            <MainContent />
          </div>
        </OrderProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;