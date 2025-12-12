// src/pages/provider/ServiceProviderReports.tsx
import React, { useEffect, useState } from 'react';
import { useAuth, User } from '../../contexts/AuthContext';
import axios from 'axios';
import { BarChart3, Calendar, DollarSign, Users } from 'lucide-react';

interface ServiceBooking {
  id: number;
  serviceName: string;
  date: string;
  customerName: string;
  price: number;
}

const ServiceProviderReports: React.FC = () => {
  const { user } = useAuth();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<ServiceBooking[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCurrentUser(user);
  }, [user]);

  const fetchBookings = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const res = await axios.get<ServiceBooking[]>(
        `http://localhost:8085/api/services/bookings?ownerId=${user.id}`
      );
      setBookings(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  // Stats (mock for now, replace with API if needed)
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((sum, b) => sum + b.price, 0);

  const stats = [
    {
      title: 'Total Bookings',
      value: totalBookings,
      icon: Users,
      color: 'bg-blue-500',
      change: '+5% from last month',
    },
    {
      title: 'Total Revenue',
      value: `LKR ${totalRevenue}`,
      icon: DollarSign,
      color: 'bg-green-500',
      change: '+10% from last month',
    },
    {
      title: 'Upcoming Services',
      value: bookings.filter(b => new Date(b.date) >= new Date()).length,
      icon: Calendar,
      color: 'bg-purple-500',
      change: '+2 from last week',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Service Provider Reports - <span className="text-blue-600">{currentUser?.username ?? 'User'}</span>
          </h1>
          <p className="text-gray-600 mt-2">
            Role: <span className="font-medium text-green-600">{currentUser?.role ?? 'N/A'}</span>
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Bookings Table */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Bookings</h2>
          {loading ? (
            <p>Loading bookings...</p>
          ) : bookings.length === 0 ? (
            <p>No bookings yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Service
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {bookings.map(booking => (
                    <tr key={booking.id}>
                      <td className="px-6 py-4 whitespace-nowrap">{booking.serviceName}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{booking.customerName}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{new Date(booking.date).toLocaleDateString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">LKR {booking.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceProviderReports;
