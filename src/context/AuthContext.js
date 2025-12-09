import React, { createContext, useState, useEffect, useContext } from 'react';
import { mockUsers as initialMockUsers } from '../data/users';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dbUsers, setDbUsers] = useState([]);

  useEffect(() => {
    const storedUsers = localStorage.getItem('db_users');
    let currentUsersList = [];

    if (storedUsers) {
      currentUsersList = JSON.parse(storedUsers);
    } else {
      currentUsersList = initialMockUsers;
      localStorage.setItem('db_users', JSON.stringify(initialMockUsers));
    }
    setDbUsers(currentUsersList);


    const storedUserId = localStorage.getItem('userId');
    if (storedUserId && currentUsersList.length > 0) {
      const foundUser = currentUsersList.find(u => u.id === parseInt(storedUserId));
      if (foundUser) {
        setUser(foundUser);
      }
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    const foundUser = dbUsers.find(
      u => u.username === username && u.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('userId', foundUser.id);
      return { success: true };
    } else {
      return { success: false, message: "Błędny login lub hasło" };
    }
  };

  const register = (userData) => {
    const exists = dbUsers.some(u => u.username === userData.username);
    if (exists) {
      return { success: false, message: "Użytkownik o takim loginie już istnieje." };
    }

    const newUser = {
      id: Date.now(), 
      username: userData.username,
      password: userData.password,
      name: userData.name,
      role: 'user'
    };

    const updatedUsersList = [...dbUsers, newUser];
    setDbUsers(updatedUsersList);
    localStorage.setItem('db_users', JSON.stringify(updatedUsersList));

    setUser(newUser);
    localStorage.setItem('userId', newUser.id);

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userId');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);