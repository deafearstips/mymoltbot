import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading, loadUser } = useAuth();

  useEffect(() => {
    if (!isAuthenticated && !loading) {
      loadUser();
    }
  }, [isAuthenticated, loading, loadUser]);

  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoute;