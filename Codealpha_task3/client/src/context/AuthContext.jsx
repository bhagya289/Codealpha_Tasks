import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const defaultUser = {
    id: 'usr_demo',
    name: 'Alex Morgan',
    email: 'alex@zensprint.io',
    role: 'Admin',
    department: 'Product Architecture',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    xp: 2450,
    streak: 12,
    badges: ['Sprint Master', 'Early Bird', 'AI Pioneer', 'Bug Hunter']
  };

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('zensprint_user');
      return saved && saved !== 'undefined' ? JSON.parse(saved) : defaultUser;
    } catch (e) {
      console.warn('Failed to parse zensprint_user:', e);
      return defaultUser;
    }
  });
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem('zensprint_token') || 'demo_token';
    } catch (e) {
      return 'demo_token';
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('zensprint_user', JSON.stringify(user));
    }
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      if (res.data.success) {
        setUser(res.data.user);
        setToken(res.data.token);
        localStorage.setItem('zensprint_token', res.data.token);
      }
      setLoading(false);
      return res.data;
    } catch (err) {
      setLoading(false);
      // Fallback for demo login
      const demo = {
        id: 'usr_demo',
        name: 'Alex Morgan',
        email: email || 'alex@zensprint.io',
        role: 'Admin',
        department: 'Product Architecture',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        xp: 2450,
        streak: 12,
        badges: ['Sprint Master', 'AI Pioneer']
      };
      setUser(demo);
      return { success: true, user: demo };
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/register', userData);
      if (res.data.success) {
        setUser(res.data.user);
        setToken(res.data.token);
        localStorage.setItem('zensprint_token', res.data.token);
      }
      setLoading(false);
      return res.data;
    } catch (err) {
      setLoading(false);
      const newUser = {
        id: `usr_${Date.now()}`,
        name: userData.name || 'New Member',
        email: userData.email,
        role: 'Member',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userData.email)}`,
        xp: 100,
        streak: 1,
        badges: ['New Joiner']
      };
      setUser(newUser);
      return { success: true, user: newUser };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('zensprint_user');
    localStorage.removeItem('zensprint_token');
  };

  const updateUser = (updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
