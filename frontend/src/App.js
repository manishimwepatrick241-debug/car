// App.js
// This is the root of the React app
// It sets up all routes and wraps protected pages with MainLayout

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './hooks/ProtectedRoute';
import MainLayout from './layouts/MainLayout';

// Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Vehicles from './pages/Vehicles';
import Drivers from './pages/Drivers';
import Trips from './pages/Trips';
import FuelRecords from './pages/FuelRecords';

// Wrap a page with the sidebar layout + protection
const PrivatePage = ({ children }) => (
  <ProtectedRoute>
    <MainLayout>{children}</MainLayout>
  </ProtectedRoute>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected routes — require login */}
          <Route path="/dashboard" element={<PrivatePage><Dashboard /></PrivatePage>} />
          <Route path="/vehicles" element={<PrivatePage><Vehicles /></PrivatePage>} />
          <Route path="/drivers" element={<PrivatePage><Drivers /></PrivatePage>} />
          <Route path="/trips" element={<PrivatePage><Trips /></PrivatePage>} />
          <Route path="/fuel" element={<PrivatePage><FuelRecords /></PrivatePage>} />

          {/* Default redirect */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
