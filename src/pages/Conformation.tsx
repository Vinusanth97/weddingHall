import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { CheckCircle, Home } from 'lucide-react';

const Confirmation: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const goToHome = () => {
    navigate('/'); // Redirect to home page
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-md">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Thanks for choosing our services!</h2>
        {user && (
          <p className="text-gray-600 mb-4">
            Hi {user.username || user.username}, your booking has been successfully completed.
          </p>
        )}
        {!user && (
          <p className="text-gray-600 mb-4">
            Your booking has been successfully completed.
          </p>
        )}
        <button
          onClick={goToHome}
          className="mt-4 flex items-center justify-center bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700"
        >
          <Home className="h-5 w-5 mr-2" />
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default Confirmation;
