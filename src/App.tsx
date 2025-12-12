import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './contexts/AuthContext';

import { LanguageProvider } from './contexts/LanguageContext';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Halls from './pages/Halls';
import HallDetails from './pages/HallDetails';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import Booking from './pages/Booking';
import BookingSummary from './pages/BookingSummary';
import Payment from './pages/Payment';
import MyBookings from './pages/MyBookings';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminHalls from './pages/admin/AdminHalls';
import AdminServices from './pages/admin/AdminServices';
import AdminReports from './pages/admin/AdminReports';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import ServiceProviderDashboard from './pages/provider/ServiceProviderDashboard';
import Confirmation from './pages/Conformation';
import AdminViewAllBooking from './pages/AdminViewAllBooking';
import BookingDetails from './pages/BookDetails';
import { User } from 'lucide-react';

// 🔹 Session Timeout Modal

const SessionTimeoutModal: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-md">
        {/* Clock Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-16 w-16 text-gray-600 mx-auto mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>

        <h2 className="text-2xl font-bold text-gray-900 mb-2">Session Timeout</h2>
        <p className="text-gray-600 mb-4">Your session has expired. Please login again.</p>
        <button
          onClick={onLogout}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Login
        </button>
      </div>
    </div>
  );
};

function AppContent() {
    const { user } = useAuth(); // this gives you the logged-in user
  const users = user || {}; // ensure users is always an object
  const [sessionExpired, setSessionExpired] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Auto logout after 15 min (900000 ms)
    const timer = setTimeout(() => {
      setSessionExpired(true);
    }, 900000);

    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    // Clear any stored tokens
    localStorage.removeItem('token');
    sessionStorage.clear();
    setSessionExpired(false);
    navigate('/login');
  };

  return (
    <>
      {sessionExpired && <SessionTimeoutModal onLogout={handleLogout} />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/halls" element={<Layout><Halls /></Layout>} />
        <Route path="/hall/:id" element={<Layout><HallDetails /></Layout>} />
        <Route path="/about" element={<Layout><AboutUs /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/summary" element={<Layout><BookingSummary/></Layout>} />
        {/* <Route path="/confirmation" element={<Layout><Confirmation/></Layout>} /> */}
        <Route path="/adminViewAllBooking" element={<Layout><AdminViewAllBooking/></Layout>} />
        <Route path="/reports" element={<Layout><AdminReports/></Layout>}/>
        <Route path="/booking/:bookingId" element={<Layout><BookingDetails/></Layout>} />


        {/* Protected User Routes */}
        <Route path="/profile" element={
          <ProtectedRoute><Layout><Profile /></Layout></ProtectedRoute>
        } />
        <Route path="/notifications" element={
          <ProtectedRoute><Layout><Notifications /></Layout></ProtectedRoute>
        } />
        <Route path="/bookings" element={
          <ProtectedRoute>
            <Layout>
              {user ? <MyBookings userId={Number(user.id)} /> : <p>Loading...</p>}
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/booking/summary" element={
          <ProtectedRoute><Layout><BookingSummary /></Layout></ProtectedRoute>
        } />
        <Route path="/payment" element={
          <ProtectedRoute><Layout><Payment /></Layout></ProtectedRoute>
        } />
        <Route path="/booking" element={
          <ProtectedRoute><Layout><Booking /></Layout></ProtectedRoute>
        } />

        {/* Protected Admin Routes */}
        <Route path="/admin" element={
          <ProtectedRoute requireAdmin><Layout><AdminDashboard /></Layout></ProtectedRoute>
        } />
        <Route path="/admin/halls" element={
          <ProtectedRoute requireAdmin><Layout><AdminHalls /></Layout></ProtectedRoute>
        } />
        <Route path="/admin/services" element={
          <ProtectedRoute requireAdmin><Layout><AdminServices /></Layout></ProtectedRoute>
        } />
        <Route path="/admin/reports" element={
          <ProtectedRoute requireAdmin><Layout><AdminReports /></Layout></ProtectedRoute>
        } />

        {/* For Provider */}
        <Route path="/provider" element={
          <ProtectedRoute requireProvider><Layout><ServiceProviderDashboard /></Layout></ProtectedRoute>
        } />
        <Route path="/provider/halls" element={
          <ProtectedRoute requireProvider><Layout><AdminHalls /></Layout></ProtectedRoute>
        } />
        <Route path="/provider/services" element={
          <ProtectedRoute requireProvider><Layout><AdminServices /></Layout></ProtectedRoute>
        } />
        <Route path="/provider/reports" element={
          <ProtectedRoute requireProvider><Layout><AdminReports /></Layout></ProtectedRoute>
        } />

        <Route path="/booking/confirmation/" element={
          <ProtectedRoute requireProvider><Layout><Confirmation/></Layout></ProtectedRoute>
        } />
      </Routes>
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </Router>
    </LanguageProvider>
  );
}

export default App;
