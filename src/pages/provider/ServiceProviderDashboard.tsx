// src/pages/provider/ServiceProviderDashboard.tsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, User } from '../../contexts/AuthContext';
import { BarChart3, Users, Star } from 'lucide-react';

interface StatsItem {
  title: string;
  value: string | number;
  icon: React.FC<any>;
  color: string;
  change: string;
}

interface QuickAction {
  title: string;
  description: string;
  icon: React.FC<any>;
  link: string;
  color: string;
}

const ServiceProviderDashboard: React.FC = () => {
  const { user } = useAuth();
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    setCurrentUser(user);
  }, [user]);

  // Mock stats - you can replace with API calls later
  const stats: StatsItem[] = [
    {
      title: 'Total Services',
      value: '12',
      icon: Users,
      color: 'bg-blue-500',
      change: '+2 this month',
    },
    {
      title: 'Total Bookings',
      value: '34',
      icon: BarChart3,
      color: 'bg-green-500',
      change: '+15% from last month',
    },
    {
      title: 'Average Rating',
      value: '4.5',
      icon: Star,
      color: 'bg-yellow-500',
      change: '0.3 points up',
    },
  ];

  const quickActions: QuickAction[] = [
    {
      title: 'Manage Services',
      description: 'Add, edit, or remove your services',
      icon: Users,
      link: '/provider/services',
      color: 'bg-green-100 text-green-700',
    },
    {
      title: 'View Reports',
      description: 'Check booking reports and analytics',
      icon: BarChart3,
      link: '/provider/reports',
      color: 'bg-purple-100 text-purple-700',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back,&nbsp;
            <span className="text-blue-600">{currentUser?.username ?? 'User'}</span>!
          </h1>
          <p className="text-lg text-gray-600 mt-1">
            Role: <span className="font-medium text-green-600">{currentUser?.role ?? 'N/A'}</span>
          </p>
          <p className="text-gray-600 mt-2">
            Here's an overview of your service provider activities.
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

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                {quickActions.map((action, idx) => (
                  <Link
                    key={idx}
                    to={action.link}
                    className="block p-4 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}>
                        <action.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{action.title}</h3>
                        <p className="text-sm text-gray-600">{action.description}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Placeholder for other content, e.g., recent bookings */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activities</h2>
              <p className="text-gray-600">No recent activities yet.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceProviderDashboard;
