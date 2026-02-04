import React, { createContext, useContext, useReducer } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        loading: true,
        error: null
      };
    case 'LOGIN_SUCCESS':
      localStorage.setItem('token', action.payload.token);
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token
      };
    case 'LOGIN_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case 'LOGOUT':
      localStorage.removeItem('token');
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null
      };
    case 'SET_USER':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    isAuthenticated: false,
    loading: false,
    user: null,
    token: localStorage.getItem('token')
  });

  // Load user from token
  const loadUser = async () => {
    const token = localStorage.getItem('token');
    
    if (token) {
      try {
        const res = await axios.get('/api/auth/me', {
          headers: {
            'x-auth-token': token
          }
        });
        
        dispatch({
          type: 'SET_USER',
          payload: res.data.user
        });
      } catch (err) {
        console.error('Error loading user:', err);
        dispatch({
          type: 'LOGOUT'
        });
      }
    }
  };

  // Login user
  const login = async (email, password) => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      const res = await axios.post('/api/auth/login', {
        email,
        password
      });
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: res.data
      });
      
      return { success: true };
    } catch (err) {
      const errorMsg = err.response?.data?.msg || 'Login failed';
      dispatch({
        type: 'LOGIN_ERROR',
        payload: errorMsg
      });
      return { success: false, error: errorMsg };
    }
  };

  // Register user
  const register = async (username, email, password) => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      const res = await axios.post('/api/auth/register', {
        username,
        email,
        password
      });
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: res.data
      });
      
      return { success: true };
    } catch (err) {
      const errorMsg = err.response?.data?.msg || 'Registration failed';
      dispatch({
        type: 'LOGIN_ERROR',
        payload: errorMsg
      });
      return { success: false, error: errorMsg };
    }
  };

  // Logout user
  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        register,
        logout,
        loadUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};