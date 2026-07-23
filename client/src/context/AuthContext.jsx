import React, { createContext, useState, useEffect } from 'react';
import { authApi } from '../api/authApi';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          if (token === 'mock-token') {
            const savedUser = localStorage.getItem('user');
            setUser(savedUser ? JSON.parse(savedUser) : { name: 'Mock User', role: 'donor' });
          } else {
            const data = await authApi.getMe();
            setUser(data.user);
          }
        } catch (error) {
          console.error('Auth initialization failed', error);
          setToken(null);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [token]);

  const login = async (email, password, role) => {
    try {
      const data = await authApi.login(email, password, role);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      return data;
    } catch (error) {
      console.warn("Backend auth failed, attempting local mock fallback...", error);
      
      const mockUsers = {
        'admin@resqfood.com': { name: 'System Admin', role: 'admin' },
        'taj@example.com': { name: 'Taj Hotel', role: 'donor' },
        'bakery@example.com': { name: 'Fresh Bakery', role: 'donor' },
        'bigbazaar@example.com': { name: 'BigBazaar', role: 'donor' },
        'feedingindia@example.com': { name: 'Feeding India Foundation', role: 'ngo' },
        'rotibank@example.com': { name: 'Roti Bank Mumbai', role: 'ngo' },
        'rha@example.com': { name: 'Robin Hood Army Delhi', role: 'ngo' }
      };

      const matchedUser = mockUsers[email.toLowerCase()];
      if (matchedUser && matchedUser.role === role) {
        const mockUser = { id: 'mock-id', name: matchedUser.name, email, role };
        setToken('mock-token');
        setUser(mockUser);
        localStorage.setItem('token', 'mock-token');
        localStorage.setItem('user', JSON.stringify(mockUser));
        return { token: 'mock-token', user: mockUser };
      }
      throw error;
    }
  };

  const register = async (data) => {
    const resData = await authApi.register(data);
    return resData;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const updateProfile = async (data) => {
    const resData = await authApi.updateProfile(data);
    setUser(resData.user);
    return resData;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
