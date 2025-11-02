import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('userRole');
    if (token && userRole) {
      setUser({ token, role: userRole });
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password, role) => {
    // Mock login - in real app, this would call an API
    if (email === 'admin@admin.com' && password === '12345678' && role === 'Admin') {
      const token = 'mock-jwt-token';
      setUser({ token, role });
      localStorage.setItem('token', token);
      localStorage.setItem('userRole', role);
      return { success: true };
    } else if (email === 'employee@employee.com' && password === '12345678' && role === 'Employee') {
      const token = 'mock-jwt-token-employee';
      setUser({ token, role });
      localStorage.setItem('token', token);
      localStorage.setItem('userRole', role);
      return { success: true };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
  };

  const value = {
    user,
    login,
    logout,
    isLoading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
