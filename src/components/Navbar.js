import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  const styles = {
    nav: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '1rem',
      backgroundColor: '#282c34',
      color: 'white',
      alignItems: 'center'
    },
    button: {
      padding: '5px 10px',
      cursor: 'pointer',
      marginLeft: '10px'
    }
  };

  return (
    <nav style={styles.nav}>
      <div>
        <h2>Sklep</h2>
      </div>
      <div>
        {user ? (
          <>
            <span>Witaj, <strong>{user.name}</strong> ({user.role}) </span>
            <button onClick={logout} style={styles.button}>Wyloguj</button>
          </>
        ) : (
          <span>Nie jesteś zalogowany</span>
        )}
      </div>
    </nav>
  );
};

export default Navbar;