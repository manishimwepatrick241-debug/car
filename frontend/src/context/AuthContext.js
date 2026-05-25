// context/AuthContext.js
// This provides login state to every component in the app
// Think of it as a "global store" for the logged-in user

import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Load user from localStorage so they stay logged in on refresh
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('swiftUser');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (userData, token) => {
    localStorage.setItem('swiftUser', JSON.stringify(userData));
    localStorage.setItem('swiftToken', token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('swiftUser');
    localStorage.removeItem('swiftToken');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook — makes it easy to use auth anywhere: const { user } = useAuth()
export const useAuth = () => useContext(AuthContext);
