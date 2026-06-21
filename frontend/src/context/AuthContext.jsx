import React, { createContext, useState, useEffect, useContext } from 'react';
import { api } from '../utils/api.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize Auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('propspace_token');
      const storedUser = localStorage.getItem('propspace_user');

      if (storedToken && storedUser) {
        try {
          setUser(JSON.parse(storedUser));
          
          // Verify with server in background to ensure token is valid
          const profileData = await api.get('/users/profile');
          setUser(profileData.user);
          localStorage.setItem('propspace_user', JSON.stringify(profileData.user));
        } catch (error) {
          console.warn('Auth token validation failed, logging out:', error.message);
          logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();

    // Listen for global interceptor sign-outs
    const handleSessionExpired = () => {
      setUser(null);
    };

    window.addEventListener('auth_session_expired', handleSessionExpired);
    return () => {
      window.removeEventListener('auth_session_expired', handleSessionExpired);
    };
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await api.post('/auth/login', { email, password });
      localStorage.setItem('propspace_token', data.token);
      localStorage.setItem('propspace_user', JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } finally {
      setLoading(false);
    }
  };

  const register = async (username, email, password) => {
    setLoading(true);
    try {
      const data = await api.post('/auth/register', { username, email, password });
      localStorage.setItem('propspace_token', data.token);
      localStorage.setItem('propspace_user', JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('propspace_token');
    localStorage.removeItem('propspace_user');
    setUser(null);
  };

  const updateProfile = async (profileData) => {
    const data = await api.put('/users/profile', profileData);
    localStorage.setItem('propspace_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const changePassword = async (oldPassword, newPassword) => {
    await api.put('/users/security', { oldPassword, newPassword });
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
