import { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [selectedCompany, setSelectedCompany] = useState(null);

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ token, setToken, selectedCompany, setSelectedCompany, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
