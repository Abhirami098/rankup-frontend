import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for token on initial load
    const token = localStorage.getItem('rankup_token');
    if (token) {
      // Setup mock user for now, in a real app this would verify with backend
      try {
        const userData = JSON.parse(localStorage.getItem('rankup_user'));
        if (userData) {
          setUser(userData);
          // Set axios default header
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
      } catch (e) {
        console.error("Failed to parse user data", e);
        localStorage.removeItem('rankup_token');
        localStorage.removeItem('rankup_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const userData = response.data;
      
      const enhancedUser = {
        ...userData,
        name: userData.username, // map backend 'username' to frontend 'name'
        skillLevel: 1250,
        score: userData.score || 4500,
        rank: 42,
        title: 'Scholar',
        // trust the backend role completely now
        role: userData.role || 'user'
      };
      
      const mockToken = 'mock_jwt_token_' + Date.now();
      
      localStorage.setItem('rankup_token', mockToken);
      localStorage.setItem('rankup_user', JSON.stringify(enhancedUser));
      api.defaults.headers.common['Authorization'] = `Bearer ${mockToken}`;
      
      setUser(enhancedUser);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await api.post('/auth/register', { username: name, email, password });
      const userData = response.data;
      
      const enhancedUser = {
        ...userData,
        name: userData.username,
        skillLevel: 1000,
        score: userData.score || 0,
        rank: 999,
        title: 'Beginner',
        role: userData.role || 'user'
      };
      
      const mockToken = 'mock_jwt_token_' + Date.now();
      
      localStorage.setItem('rankup_token', mockToken);
      localStorage.setItem('rankup_user', JSON.stringify(enhancedUser));
      api.defaults.headers.common['Authorization'] = `Bearer ${mockToken}`;
      
      setUser(enhancedUser);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      };
    }
  };

  const adminLogin = async (email, password) => {
    try {
      const response = await api.post('/auth/admin-login', { email, password });
      const userData = response.data;
      
      const enhancedUser = {
        ...userData,
        name: userData.username,
        skillLevel: 9999,
        score: userData.score || 0,
        rank: 1,
        title: 'Administrator',
        role: 'admin'
      };
      
      const mockToken = 'mock_jwt_token_admin_' + Date.now();
      
      localStorage.setItem('rankup_token', mockToken);
      localStorage.setItem('rankup_user', JSON.stringify(enhancedUser));
      api.defaults.headers.common['Authorization'] = `Bearer ${mockToken}`;
      
      setUser(enhancedUser);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Admin Login failed' 
      };
    }
  };

  const adminRegister = async (name, email, password) => {
    try {
      const response = await api.post('/auth/admin-register', { username: name, email, password });
      const userData = response.data;
      
      const enhancedUser = {
        ...userData,
        name: userData.username,
        skillLevel: 9999,
        score: userData.score || 0,
        rank: 1,
        title: 'Administrator',
        role: 'admin'
      };
      
      const mockToken = 'mock_jwt_token_' + Date.now();
      
      localStorage.setItem('rankup_token', mockToken);
      localStorage.setItem('rankup_user', JSON.stringify(enhancedUser));
      api.defaults.headers.common['Authorization'] = `Bearer ${mockToken}`;
      
      setUser(enhancedUser);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Admin Registration failed' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('rankup_token');
    localStorage.removeItem('rankup_user');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    register,
    adminLogin,
    adminRegister,
    logout,
    setUser // For updating scores/stats after duels
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
