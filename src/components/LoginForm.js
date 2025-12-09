import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const LoginForm = ({ switchToRegister }) => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); 
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.username || !formData.password) {
      setError("Wypełnij wszystkie pola");
      return;
    }

    const result = login(formData.username, formData.password);
    
    if (!result.success) {
      setError(result.message);
    }
  };


  const styles = {
    container: { maxWidth: '300px', margin: '2rem auto', textAlign: 'center' },
    input: { display: 'block', width: '100%', padding: '8px', marginBottom: '10px' },
    error: { color: 'red', marginBottom: '10px', fontSize: '0.9rem' },
    button: { width: '100%', padding: '10px', backgroundColor: '#61dafb', border: 'none', cursor: 'pointer' }
  };

  return (
    <div style={styles.container}>
      <h3>Zaloguj się</h3>
      <p>Testowe dane: admin / 123</p>
      
      <form onSubmit={handleSubmit}>
        {error && <div style={styles.error}>{error}</div>}
        
        <input
          type="text"
          name="username"
          placeholder="Login"
          value={formData.username}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Hasło"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Zaloguj</button>
      </form>
      <p style={{fontSize: '0.9rem', marginTop: '10px'}}>
       Nie masz konta? <span style={{color: 'blue', cursor: 'pointer', textDecoration: 'underline'}} onClick={switchToRegister}>Zarejestruj się</span>
     </p>
    </div>
  );
};

export default LoginForm;