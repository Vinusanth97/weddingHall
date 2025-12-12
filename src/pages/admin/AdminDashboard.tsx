// import React from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../../contexts/AuthContext';
// import { mockHalls, mockBookings } from '../../data/mockData';
// import { 
//   Building2, Calendar, DollarSign, Users, TrendingUp, 
//   Star, MapPin, Clock, BarChart3 
// } from 'lucide-react';
// import { useNavigate } from "react-router-dom";

// const AdminDashboard: React.FC = () => {
//   const { user } = useAuth();

//   // Calculate statistics
//   const totalHalls = mockHalls.length;
//   const totalBookings = mockBookings.length;
//   const totalRevenue = mockBookings.reduce((sum, booking) => sum + booking.total_price, 0);
//   const averageRating = mockHalls.reduce((sum, hall) => sum + hall.rating, 0) / mockHalls.length;

//   const recentBookings = mockBookings.slice(0, 5);

//   const stats = [
//     {
//       title: 'Total Halls',
//       value: totalHalls,
//       icon: Building2,
//       color: 'bg-blue-500',
//       change: '+2 this month'
//     },
//     {
//       title: 'Total Bookings',
//       value: totalBookings,
//       icon: Calendar,
//       color: 'bg-green-500',
//       change: '+12% from last month'
//     },
//     {
//       title: 'Total Revenue',
//       value: `₹${(totalRevenue / 100000).toFixed(1)}L`,
//       icon: DollarSign,
//       color: 'bg-purple-500',
//       change: '+18% from last month'
//     },
//     {
//       title: 'Average Rating',
//       value: averageRating.toFixed(1),
//       icon: Star,
//       color: 'bg-yellow-500',
//       change: '0.2 points up'
//     }
//   ];

//   const quickActions = [
//     {
//       title: 'Manage Halls',
//       description: 'Add, edit, or remove halls',
//       icon: Building2,
//       link: '/admin/halls',
//       color: 'bg-blue-100 text-blue-700'
//     },
//     {
//       title: 'View Reports',
//       description: 'Detailed analytics and reports',
//       icon: BarChart3,
//       link: '/admin/reports',
//       color: 'bg-purple-100 text-purple-700'
//     },
//     {
//       title: 'Manage Services',
//       description: 'Add or update services',
//       icon: Users,
//       link: '/admin/services',
//       color: 'bg-green-100 text-green-700'
//     }
//   ];
//   const navigate = useNavigate();
//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//        <div className="mb-8">
//       <div className="flex justify-between items-center">
//         <h1 className="text-3xl font-bold text-gray-900">
//           Welcome back,&nbsp;
//           <span className="text-blue-600">{user?.username}</span>!
//         </h1>
//         <button
//           onClick={() => navigate("/register")}
//           className="text-sm text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
//         >
//           Register
//         </button>
//       </div>

//       <p className="text-lg text-gray-600 mt-1">
//         Role: <span className="font-medium text-green-600">{user?.role}</span>
//       </p>

//       <p className="text-gray-600 mt-2">
//         Here's what's happening with your hall booking business today.
//       </p>
//     </div>

//         {/* Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {stats.map((stat, index) => (
//             <div key={index} className="bg-white rounded-xl shadow-lg p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-600">{stat.title}</p>
//                   <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
//                   <p className="text-sm text-green-600 mt-1">{stat.change}</p>
//                 </div>
//                 <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
//                   <stat.icon className="h-6 w-6 text-white" />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Quick Actions */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
//               <div className="space-y-3">
//                 {quickActions.map((action, index) => (
//                   <Link
//                     key={index}
//                     to={action.link}
//                     className="block p-4 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
//                   >
//                     <div className="flex items-center space-x-3">
//                       <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}>
//                         <action.icon className="h-5 w-5" />
//                       </div>
//                       <div>
//                         <h3 className="font-medium text-gray-900">{action.title}</h3>
//                         <p className="text-sm text-gray-600">{action.description}</p>
//                       </div>
//                     </div>
//                   </Link>
//                 ))}
//               </div>
//             </div>

//             {/* Top Performing Halls */}
//             <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
//               <h2 className="text-xl font-bold text-gray-900 mb-4">Top Performing Halls</h2>
//               <div className="space-y-3">
//                 {mockHalls.slice(0, 3).map((hall) => (
//                   <div key={hall.id} className="flex items-center space-x-3">
//                     <img
//                       src={hall.images[0]}
//                       alt={hall.name}
//                       className="w-12 h-12 object-cover rounded-lg"
//                     />
//                     <div className="flex-1">
//                       <h3 className="font-medium text-gray-900">{hall.name}</h3>
//                       <div className="flex items-center space-x-2 text-sm text-gray-600">
//                         <MapPin className="h-3 w-3" />
//                         <span>{hall.location}</span>
//                       </div>
//                     </div>
//                     <div className="text-right">
//                       <div className="flex items-center text-sm text-yellow-600">
//                         <Star className="h-3 w-3 mr-1" />
//                         <span>{hall.rating}</span>
//                       </div>
//                       <p className="text-xs text-gray-500">{hall.totalReviews} reviews</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Recent Bookings */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <div className="flex items-center justify-between mb-4">
//                 <h2 className="text-xl font-bold text-gray-900">Recent Bookings</h2>
//                 <Link
//                   to="/admin/bookings"
//                   className="text-blue-600 hover:text-blue-700 text-sm font-medium"
//                 >
//                   View All
//                 </Link>
//               </div>

//               <div className="overflow-x-auto">
//                 <table className="w-full">
//                   <thead>
//                     <tr className="border-b border-gray-200">
//                       <th className="text-left py-3 px-4 font-medium text-gray-600">Hall</th>
//                       <th className="text-left py-3 px-4 font-medium text-gray-600">Customer</th>
//                       <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
//                       <th className="text-left py-3 px-4 font-medium text-gray-600">Amount</th>
//                       <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {recentBookings.map((booking) => {
//                       const hall = mockHalls.find(h => h.id === booking.hall_id);
//                       return (
//                         <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
//                           <td className="py-3 px-4">
//                             <div className="flex items-center space-x-3">
//                               {hall && (
//                                 <img
//                                   src={hall.images[0]}
//                                   alt={hall.name}
//                                   className="w-8 h-8 object-cover rounded"
//                                 />
//                               )}
//                               <span className="font-medium text-gray-900">
//                                 {hall?.name || 'Unknown Hall'}
//                               </span>
//                             </div>
//                           </td>
//                           <td className="py-3 px-4 text-gray-600">User #{booking.user_id}</td>
//                           <td className="py-3 px-4 text-gray-600">
//                             {new Date(booking.event_date).toLocaleDateString()}
//                           </td>
//                           <td className="py-3 px-4 font-medium text-gray-900">
//                             ₹{booking.total_price.toLocaleString()}
//                           </td>
//                           <td className="py-3 px-4">
//                             <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                               booking.status === 'confirmed' 
//                                 ? 'bg-green-100 text-green-800'
//                                 : booking.status === 'pending'
//                                 ? 'bg-yellow-100 text-yellow-800'
//                                 : 'bg-red-100 text-red-800'
//                             }`}>
//                               {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
//                             </span>
//                           </td>
//                         </tr>
//                       );
//                     })}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             {/* Revenue Chart Placeholder */}
//             <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
//               <h2 className="text-xl font-bold text-gray-900 mb-4">Revenue Overview</h2>
//               <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
//                 <div className="text-center">
//                   <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-2" />
//                   <p className="text-gray-600">Revenue chart would be displayed here</p>
//                   <p className="text-sm text-gray-500">Integration with charting library needed</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;// AdminDashboard.tsx
// import React, { useEffect, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth, User } from '../../contexts/AuthContext';
// import { mockHalls, mockBookings } from '../../data/mockData';
// import {
//   Building2,
//   Calendar,
//   DollarSign,
//   Users,
//   TrendingUp,
//   Star,
//   MapPin,
//   BarChart3
// } from 'lucide-react';

// const AdminDashboard: React.FC = () => {
//   const { user } = useAuth();
//   const navigate = useNavigate();
//   const [currentUser, setCurrentUser] = useState<User | null>(null);

//   // Ensure currentUser updates when AuthContext user changes
//   useEffect(() => {
//     setCurrentUser(user);
//   }, [user]);

//   // Calculate statistics
//   const totalHalls = mockHalls.length;
//   const totalBookings = mockBookings.length;
//   const totalRevenue = mockBookings.reduce((sum, booking) => sum + booking.total_price, 0);
//   const averageRating =
//     mockHalls.length > 0
//       ? mockHalls.reduce((sum, hall) => sum + hall.rating, 0) / mockHalls.length
//       : 0;

//   const recentBookings = mockBookings.slice(0, 5);

//   const stats = [
//     {
//       title: 'Total Halls',
//       value: totalHalls,
//       icon: Building2,
//       color: 'bg-blue-500',
//       change: '+2 this month'
//     },
//     {
//       title: 'Total Bookings',
//       value: totalBookings,
//       icon: Calendar,
//       color: 'bg-green-500',
//       change: '+12% from last month'
//     },
//     {
//       title: 'Total Revenue',
//       value: `LKR${(totalRevenue / 100000).toFixed(1)}L`,
//       icon: DollarSign,
//       color: 'bg-purple-500',
//       change: '+18% from last month'
//     },
//     {
//       title: 'Average Rating',
//       value: averageRating.toFixed(1),
//       icon: Star,
//       color: 'bg-yellow-500',
//       change: '0.2 points up'
//     }
//   ];

//   const quickActions = [
//     {
//       title: 'Manage Halls',
//       description: 'Add, edit, or remove halls',
//       icon: Building2,
//       link: '/admin/halls',
//       color: 'bg-blue-100 text-blue-700'
//     },
//     {
//       title: 'View Reports',
//       description: 'Detailed analytics and reports',
//       icon: BarChart3,
//       link: '/admin/reports',
//       color: 'bg-purple-100 text-purple-700'
//     },
//     {
//       title: 'Manage Services',
//       description: 'Add or update services',
//       icon: Users,
//       link: '/admin/services',
//       color: 'bg-green-100 text-green-700'
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-8">
//           <div className="flex justify-between items-center">
//             <h1 className="text-3xl font-bold text-gray-900">
//               Welcome back,&nbsp;
//               <span className="text-blue-600">{currentUser?.username ?? 'Admin'}</span>!
//             </h1>
//             <button
//               onClick={() => navigate('/register')}
//               className="text-sm text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
//             >
//               Register
//             </button>
//           </div>
//           <p className="text-lg text-gray-600 mt-1">
//             Role: <span className="font-medium text-green-600">{currentUser?.role ?? 'N/A'}</span>
//           </p>
//           <p className="text-gray-600 mt-2">
//             Here's what's happening with your hall booking business today.
//           </p>
//         </div>

//         {/* Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {stats.map((stat, index) => (
//             <div key={index} className="bg-white rounded-xl shadow-lg p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-600">{stat.title}</p>
//                   <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
//                   <p className="text-sm text-green-600 mt-1">{stat.change}</p>
//                 </div>
//                 <div
//                   className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}
//                 >
//                   <stat.icon className="h-6 w-6 text-white" />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Quick Actions */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
//               <div className="space-y-3">
//                 {quickActions.map((action, index) => (
//                   <Link
//                     key={index}
//                     to={action.link}
//                     className="block p-4 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
//                   >
//                     <div className="flex items-center space-x-3">
//                       <div
//                         className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}
//                       >
//                         <action.icon className="h-5 w-5" />
//                       </div>
//                       <div>
//                         <h3 className="font-medium text-gray-900">{action.title}</h3>
//                         <p className="text-sm text-gray-600">{action.description}</p>
//                       </div>
//                     </div>
//                   </Link>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Recent Bookings + Revenue Chart can remain the same */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;


//STEP00003 #$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, User } from '../../contexts/AuthContext';
import {
  Building2,
  Calendar,
  DollarSign,
  Users,
  Star,
  BarChart3,
  Settings
} from 'lucide-react';
import axios from 'axios';

interface Hall {
  id: number;
  name: string;
  rating: number;
}

interface Booking {
  id: number;
  hallName: string;
  userName: string;
  eventDate: string;
  totalAmount: number;
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [halls, setHalls] = useState<Hall[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    setCurrentUser(user);
  }, [user]);

  useEffect(() => {
    fetchHalls();
    fetchBookings();
  }, []);

  const fetchHalls = () => {
    axios
      .get('http://localhost:8085/api/halls')
      .then(res => setHalls(Array.isArray(res.data) ? res.data : res.data.data || []))
      .catch(err => console.error('Error fetching halls:', err));
  };

  const fetchBookings = () => {
    axios
      .get('http://localhost:8085/api/bookings')
      .then(res => setBookings(Array.isArray(res.data) ? res.data : res.data.data || []))
      .catch(err => console.error('Error fetching bookings:', err));
  };

  // Calculate statistics dynamically
  const totalHalls = halls.length;
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  const averageRating =
    halls.length > 0 ? halls.reduce((sum, h) => sum + (h.rating || 0), 0) / halls.length : 0;

  const stats = [
    {
      title: 'Total Halls',
      value: totalHalls,
      icon: Building2,
      color: 'bg-blue-500',
      change: '+2 this month',
      link: '/halls'
    },
    {
      title: 'Total Bookings',
      value: totalBookings,
      icon: Calendar,
      color: 'bg-green-500',
      change: '+12% from last month',
      link: '/adminViewAllBooking'
    },
    {
      title: 'Total Revenue',
      value: `LKR${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-purple-500',
      change: '+18% from last month',
      link: '/reports'
    },
    {
      title: 'Average Rating',
      value: averageRating.toFixed(1),
      icon: Star,
      color: 'bg-yellow-500',
      change: '0.2 points up',
      link: '/adminViewRatings'
    }
  ];

  // Role-based Quick Actions
  const adminActions = [
    { title: 'Manage Halls', description: 'Add, edit, or remove halls', icon: Building2, link: '/admin/halls', color: 'bg-blue-100 text-blue-700' },
    { title: 'View Reports', description: 'Detailed analytics and reports', icon: BarChart3, link: '/admin/reports', color: 'bg-purple-100 text-purple-700' },
    { title: 'Manage Services', description: 'Add or update services', icon: Users, link: '/admin/services', color: 'bg-green-100 text-green-700' }
  ];

  const serviceProviderActions = [
    { title: 'View Reports', description: 'Check service performance', icon: BarChart3, link: '/provider/reports', color: 'bg-purple-100 text-purple-700' },
    { title: 'Manage Services', description: 'Add or update your services', icon: Settings, link: '/provider/services', color: 'bg-green-100 text-green-700' }
  ];

  const quickActions =
    currentUser?.role === 'SERVICE_PROVIDER' ? serviceProviderActions : adminActions;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back,&nbsp;
              <span className="text-blue-600">{currentUser?.username ?? 'User'}</span>!
            </h1>
            {currentUser?.role === 'ADMIN' && (
              <button
                onClick={() => navigate('/register')}
                className="text-sm text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
              >
                Register
              </button>
            )}
          </div>
          <p className="text-lg text-gray-600 mt-1">
            Role: <span className="font-medium text-green-600">{currentUser?.role ?? 'N/A'}</span>
          </p>
          <p className="text-gray-600 mt-2">Here's what's happening with your business today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Link key={index} to={stat.link} className="block bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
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
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <Link key={index} to={action.link} className="block p-4 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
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
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
