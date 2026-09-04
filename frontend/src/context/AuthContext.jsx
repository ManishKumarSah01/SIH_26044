import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('skillbridge_token');
    if (!token) {
      setUser(null);
      setProfile(null);
      setLoading(false);
      return;
    }
    try {
      const res = await api.get('/auth/me');
      if (res.data.success) {
        setUser(res.data.data.user);
        setProfile(res.data.data.profile);
      }
    } catch (err) {
      console.warn('Session check failed or expired, using cached session if present.');
      // If server returns error on token check, clear invalid token
      if (err.response?.status === 401) {
        localStorage.removeItem('skillbridge_token');
        setUser(null);
        setProfile(null);
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setError(null);
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data.success) {
        const { token, user: userData } = res.data.data;
        localStorage.setItem('skillbridge_token', token);
        setUser(userData);
        await checkAuth();
        return true;
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please check credentials.';
      setError(msg);
      return false;
    }
  };

  const register = async (formData) => {
    setError(null);
    try {
      const res = await api.post('/auth/register', formData);
      if (res.data.success) {
        const { token, user: userData } = res.data.data;
        localStorage.setItem('skillbridge_token', token);
        setUser(userData);
        await checkAuth();
        return true;
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please check inputs.';
      setError(msg);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('skillbridge_token');
    setUser(null);
    setProfile(null);
    try {
      api.post('/auth/logout');
    } catch (e) {
      // Ignore logout API error
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        error,
        login,
        register,
        logout,
        isStudent: user?.role === 'STUDENT',
        isIndustry: user?.role === 'INDUSTRY',
        isFaculty: user?.role === 'FACULTY',
        isInstitutionAdmin: user?.role === 'INSTITUTION_ADMIN',
        isPlatformAdmin: user?.role === 'PLATFORM_ADMIN',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
