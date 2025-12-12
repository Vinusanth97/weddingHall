import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
  requireProvider?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requireAdmin = false ,requireProvider=false}) => {
  const { user, isAdmin ,isProvider} = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !isAdmin) {
    return <Navigate to="/halls" replace />;
  }
  if (requireProvider && !isProvider) {
    return <Navigate to="/halls" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;