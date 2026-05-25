// hooks/ProtectedRoute.js
// Redirects to /login if user is not logged in

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  // If no user in context, send to login page
  return user ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
