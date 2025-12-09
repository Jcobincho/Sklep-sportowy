import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const RegisterForm = ({ switchToLogin }) => {
  const [formData, setFormData] = useState({ 
    username: '', 
    password: '', 
    confirmPassword: '', 
    name: '' 
  });
  const [error, setError] = useState('');
  const { register } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.username || !formData.password || !formData.name) {
      return setError("Wypełnij wszystkie pola");
    }
    if (formData.password !== formData.confirmPassword) {
      return setError("Hasła nie są identyczne");
    }

    const result = register({
      username: formData.username,
      password: formData.password,
      name: formData.name
    });

    if (!result.success) {
      setError(result.message);
    }
  };

  const styles = {
    container: { maxWidth: '300px', margin: '2rem auto', textAlign: 'center' },
    input: { display: 'block', width: '100%', padding: '8px', marginBottom: '10px' },
    error: { color: 'red', marginBottom: '10px', fontSize: '0.9rem' },
    button: { width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer', marginBottom: '10px' },
    link: { color: 'blue', cursor: 'pointer', textDecoration: 'underline' }
  };

  return (
    <div style={styles.container}>
      <h3>Zarejestruj się</h3>
      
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
          type="text"
          name="name"
          placeholder="Imię i nazwisko"
          value={formData.name}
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
        <input
          type="password"
          name="confirmPassword"
          placeholder="Powtórz hasło"
          value={formData.confirmPassword}
          onChange={handleChange}
          style={styles.input}
        />
        
        <button type="submit" style={styles.button}>Utwórz konto</button>
      </form>

      <p style={{fontSize: '0.9rem'}}>
        Masz już konto? <span style={styles.link} onClick={switchToLogin}>Zaloguj się</span>
      </p>
    </div>
  );
};

export default RegisterForm;