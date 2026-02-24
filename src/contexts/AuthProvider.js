import React, { createContext, useContext, useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { login, logout } from '../store/slices/authSlice';

// Create auth context
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  
  // Check for existing auth on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        const userJson = localStorage.getItem('user');
        
        if (token && userJson) {
          const user = JSON.parse(userJson);
          // Dispatch login action to Redux
          dispatch(login({ user, token }));
        }
      } catch (error) {
        console.error('Error checking authentication:', error);
        // Clear any invalid data
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };
    
    checkAuth();
  }, [dispatch]);
  
  // Login function
  const handleLogin = async (email, password) => {
    try {
      setLoading(true);
      
      // In a real app, this would be an API call
      // For demo purposes, we'll simulate a successful login
      const isDemoMode = localStorage.getItem('isDemoMode') === 'true';
      
      if (isDemoMode || (email === 'demo@example.com' && password === 'password')) {
        const user = {
          id: '1',
          name: 'Demo User',
          email: 'demo@example.com',
          role: 'admin',
          company: 'Acme Inc.',
          subscription: {
            plan: 'professional',
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            features: ['equipment_management', 'maintenance_tracking', 'board_management', 'team_management']
          }
        };
        
        const token = 'demo-token-12345';
        
        // Save to localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        
        // Dispatch login action to Redux
        dispatch(login({ user, token }));
        
        return { success: true };
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: error.message || 'Login failed. Please try again.' 
      };
    } finally {
      setLoading(false);
    }
  };
  
  // Signup function
  const handleSignup = async (userData) => {
    try {
      setLoading(true);
      
      // In a real app, this would be an API call
      // For demo purposes, we'll simulate a successful signup
      const user = {
        id: '1',
        name: userData.name,
        email: userData.email,
        role: 'admin',
        company: userData.company || 'New Company',
        subscription: {
          plan: 'free',
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          features: ['equipment_management', 'maintenance_tracking']
        }
      };
      
      const token = 'new-user-token-12345';
      
      // Save to localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      // Dispatch login action to Redux
      dispatch(login({ user, token }));
      
      return { success: true };
    } catch (error) {
      console.error('Signup error:', error);
      return { 
        success: false, 
        error: error.message || 'Signup failed. Please try again.' 
      };
    } finally {
      setLoading(false);
    }
  };
  
  // Logout function
  const handleLogout = () => {
    // Clear auth data from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Dispatch logout action to Redux
    dispatch(logout());
  };
  
  // Toggle demo mode
  const toggleDemoMode = (enabled) => {
    localStorage.setItem('isDemoMode', String(enabled));
    
    if (enabled) {
      // If enabling demo mode, log in as demo user
      handleLogin('demo@example.com', 'password');
    }
  };
  
  // Context value
  const value = {
    loading,
    login: handleLogin,
    signup: handleSignup,
    logout: handleLogout,
    toggleDemoMode
  };
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
