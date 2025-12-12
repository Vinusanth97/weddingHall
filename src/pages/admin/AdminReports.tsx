// import React, { useState } from 'react';
// import { mockHalls, mockBookings } from '../../data/mockData';
// import { 
//   TrendingUp, DollarSign, Calendar, Users, 
//   Building2, Star, BarChart3, PieChart 
// } from 'lucide-react';

// const AdminReports: React.FC = () => {
//   const [dateRange, setDateRange] = useState('this-month');

//   // Calculate statistics
//   const totalRevenue = mockBookings.reduce((sum, booking) => sum + booking.total_price, 0);
//   const totalBookings = mockBookings.length;
//   const averageBookingValue = totalRevenue / totalBookings;
//   const occupancyRate = (totalBookings / (mockHalls.length * 30)) * 100; // Rough calculation

//   // Revenue by month (mock data)
//   const monthlyRevenue = [
//     { month: 'Jan', revenue: 150000 },
//     { month: 'Feb', revenue: 180000 },
//     { month: 'Mar', revenue: 220000 },
//     { month: 'Apr', revenue: 200000 },
//     { month: 'May', revenue: 250000 },
//     { month: 'Jun', revenue: 280000 }
//   ];

//   // Popular halls
//   const hallBookingCounts = mockBookings.reduce((acc, booking) => {
//     acc[booking.hall_id] = (acc[booking.hall_id] || 0) + 1;
//     return acc;
//   }, {} as Record<string, number>);

//   const popularHalls = mockHalls
//     .map(hall => ({
//       ...hall,
//       bookingCount: hallBookingCounts[hall.id] || 0
//     }))
//     .sort((a, b) => b.bookingCount - a.bookingCount)
//     .slice(0, 5);

//   // Booking status distribution
//   const statusCounts = mockBookings.reduce((acc, booking) => {
//     acc[booking.status] = (acc[booking.status] || 0) + 1;
//     return acc;
//   }, {} as Record<string, number>);

//   const stats = [
//     {
//       title: 'Total Revenue',
//       value: `LKR{(totalRevenue / 100000).toFixed(1)}L`,
//       icon: DollarSign,
//       color: 'bg-green-500',
//       change: '+12.5%',
//       changeType: 'positive'
//     },
//     {
//       title: 'Total Bookings',
//       value: totalBookings,
//       icon: Calendar,
//       color: 'bg-blue-500',
//       change: '+8.2%',
//       changeType: 'positive'
//     },
//     {
//       title: 'Average Booking Value',
//       value: `LKR{averageBookingValue.toLocaleString()}`,
//       icon: TrendingUp,
//       color: 'bg-purple-500',
//       change: '+5.1%',
//       changeType: 'positive'
//     },
//     {
//       title: 'Occupancy Rate',
//       value: `${occupancyRate.toFixed(1)}%`,
//       icon: Building2,
//       color: 'bg-orange-500',
//       change: '-2.3%',
//       changeType: 'negative'
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
//               <p className="text-gray-600 mt-1">Comprehensive insights into your business performance</p>
//             </div>
//             <div className="flex items-center space-x-4">
//               <select
//                 value={dateRange}
//                 onChange={(e) => setDateRange(e.target.value)}
//                 className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               >
//                 <option value="this-week">This Week</option>
//                 <option value="this-month">This Month</option>
//                 <option value="last-month">Last Month</option>
//                 <option value="this-quarter">This Quarter</option>
//                 <option value="this-year">This Year</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {stats.map((stat, index) => (
//             <div key={index} className="bg-white rounded-xl shadow-lg p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-600">{stat.title}</p>
//                   <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
//                   <div className={`text-sm mt-1 ${
//                     stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
//                   }`}>
//                     {stat.change} from last period
//                   </div>
//                 </div>
//                 <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
//                   <stat.icon className="h-6 w-6 text-white" />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//           {/* Revenue Chart */}
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
//               <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
//               Monthly Revenue Trend
//             </h2>
//             <div className="h-64 flex items-end justify-between space-x-2">
//               {monthlyRevenue.map((data, index) => (
//                 <div key={index} className="flex flex-col items-center flex-1">
//                   <div 
//                     className="bg-blue-500 rounded-t w-full transition-all hover:bg-blue-600"
//                     style={{ 
//                       height: `${(data.revenue / Math.max(...monthlyRevenue.map(d => d.revenue))) * 200}px`,
//                       minHeight: '20px'
//                     }}
//                   ></div>
//                   <span className="text-xs text-gray-600 mt-2">{data.month}</span>
//                   <span className="text-xs text-gray-500">LKR{(data.revenue / 1000).toFixed(0)}K</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Booking Status Distribution */}
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
//               <PieChart className="h-5 w-5 mr-2 text-purple-600" />
//               Booking Status Distribution
//             </h2>
//             <div className="space-y-4">
//               {Object.entries(statusCounts).map(([status, count]) => {
//                 const percentage = (count / totalBookings * 100).toFixed(1);
//                 const colors = {
//                   confirmed: 'bg-green-500',
//                   pending: 'bg-yellow-500',
//                   cancelled: 'bg-red-500'
//                 };

//                 return (
//                   <div key={status}>
//                     <div className="flex justify-between text-sm mb-1">
//                       <span className="capitalize text-gray-700">{status}</span>
//                       <span className="text-gray-600">{count} ({percentage}%)</span>
//                     </div>
//                     <div className="w-full bg-gray-200 rounded-full h-2">
//                       <div 
//                         className={`h-2 rounded-full ${colors[status as keyof typeof colors]}`}
//                         style={{ width: `${percentage}%` }}
//                       ></div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Popular Halls */}
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <h2 className="text-xl font-bold text-gray-900 mb-4">Most Popular Halls</h2>
//             <div className="space-y-4">
//               {popularHalls.map((hall, index) => (
//                 <div key={hall.id} className="flex items-center space-x-4">
//                   <div className="text-lg font-bold text-gray-400 w-6">
//                     #{index + 1}
//                   </div>
//                   <img
//                     src={hall.images[0]}
//                     alt={hall.name}
//                     className="w-12 h-12 object-cover rounded-lg"
//                   />
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-900">{hall.name}</h3>
//                     <p className="text-sm text-gray-600">{hall.location}</p>
//                   </div>
//                   <div className="text-right">
//                     <div className="text-lg font-bold text-blue-600">{hall.bookingCount}</div>
//                     <div className="text-xs text-gray-500">bookings</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Recent Performance */}
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <h2 className="text-xl font-bold text-gray-900 mb-4">Performance Metrics</h2>
//             <div className="space-y-6">
//               <div>
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="text-sm font-medium text-gray-700">Customer Satisfaction</span>
//                   <span className="text-sm text-gray-600">4.6/5.0</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div className="h-2 bg-green-500 rounded-full" style={{ width: '92%' }}></div>
//                 </div>
//               </div>

//               <div>
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="text-sm font-medium text-gray-700">Booking Conversion Rate</span>
//                   <span className="text-sm text-gray-600">68%</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div className="h-2 bg-blue-500 rounded-full" style={{ width: '68%' }}></div>
//                 </div>
//               </div>

//               <div>
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="text-sm font-medium text-gray-700">Repeat Customer Rate</span>
//                   <span className="text-sm text-gray-600">34%</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div className="h-2 bg-purple-500 rounded-full" style={{ width: '34%' }}></div>
//                 </div>
//               </div>

//               <div>
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="text-sm font-medium text-gray-700">Average Response Time</span>
//                   <span className="text-sm text-gray-600">2.3 hours</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div className="h-2 bg-orange-500 rounded-full" style={{ width: '85%' }}></div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Export Options */}
//         <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
//           <h2 className="text-xl font-bold text-gray-900 mb-4">Export Reports</h2>
//           <div className="flex flex-wrap gap-4">
//             <button className="flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors">
//               <TrendingUp className="h-4 w-4 mr-2" />
//               Revenue Report
//             </button>
//             <button className="flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-md hover:bg-green-200 transition-colors">
//               <Calendar className="h-4 w-4 mr-2" />
//               Booking Report
//             </button>
//             <button className="flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200 transition-colors">
//               <Users className="h-4 w-4 mr-2" />
//               Customer Report
//             </button>
//             <button className="flex items-center px-4 py-2 bg-orange-100 text-orange-700 rounded-md hover:bg-orange-200 transition-colors">
//               <Building2 className="h-4 w-4 mr-2" />
//               Hall Performance
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminReports;

// STEP002 $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  TrendingUp, DollarSign, Calendar, Users, 
  Building2, Star, BarChart3, PieChart 
} from 'lucide-react';

interface Booking {
  id: number;
  status: string;
  total_price: number;
  hall_id: number;
  booking_date:Date;
 totalAmount: number;

}

interface Hall {
  id: number;
  name: string;
  location: string;
  images: string;
  hallBookingCount: number;
}

const AdminReports: React.FC = () => {
  const [dateRange, setDateRange] = useState('this-month');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [halls, setHalls] = useState<Hall[]>([]);

  useEffect(() => {
    // Fetch bookings
    axios.get('http://localhost:8085/api/bookings')
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data.data || [];
        setBookings(data);
      })
      .catch(err => console.error('Error fetching bookings:', err));

    // Fetch halls
    axios.get('http://localhost:8085/api/halls')
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data.data || [];
        setHalls(data);
      })
      .catch(err => console.error('Error fetching halls:', err));
  }, []);

  // Calculate statistics
  // const totalRevenue = bookings.reduce((sum, b) => sum + b.total_price, 0);
    const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);


  const totalBookings = bookings.length;

  // Booking status distribution
  const statusCounts = bookings.reduce((acc: Record<string, number>, b) => {
    acc[b.status] = (acc[b.status] || 0) + 1;
    return acc;
  }, {});

  // Monthly revenue calculation (example)
  const monthlyRevenue = bookings.reduce((acc: Record<string, number>, b) => {
    const month = new Date(b.booking_date).toLocaleString('default', { month: 'short' });
    acc[month] = (acc[month] || 0) + b.total_price;
    return acc;
  }, {});

  // Popular halls
  const hallBookingCounts = bookings.reduce((acc: Record<number, number>, b) => {
    acc[b.hall_id] = (acc[b.hall_id] || 0) + 1;
    return acc;
  }, {});
  
  const popularHalls = halls
    .map(h => ({
      ...h,
      bookingCount: hallBookingCounts[h.id] || 0
    }))
    .sort((a, b) => b.bookingCount - a.bookingCount)
    .slice(0, 5);

  const stats = [
    {
      title: 'Total Revenue',
      value: `LKR ${(totalRevenue / 1000).toFixed(0)}K`,
      icon: DollarSign,
      color: 'bg-green-500',
      change: '+12.5%',
      changeType: 'positive'
    },
    {
      title: 'Total Bookings',
      value: totalBookings,
      icon: Calendar,
      color: 'bg-blue-500',
      change: '+8.2%',
      changeType: 'positive'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
              <p className="text-gray-600 mt-1">Comprehensive insights into your business performance</p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="this-week">This Week</option>
                <option value="this-month">This Month</option>
                <option value="last-month">Last Month</option>
                <option value="this-quarter">This Quarter</option>
                <option value="this-year">This Year</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <div className={`text-sm mt-1 ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} from last period
                  </div>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
              Monthly Revenue Trend
            </h2>
            <div className="h-64 flex items-end justify-between space-x-2">
              {Object.entries(monthlyRevenue).map(([month, revenue]) => (
                <div key={month} className="flex flex-col items-center flex-1">
                  <div 
                    className="bg-blue-500 rounded-t w-full transition-all hover:bg-blue-600"
                    style={{ 
                      height: `${(revenue / Math.max(...Object.values(monthlyRevenue))) * 200}px`,
                      minHeight: '20px'
                    }}
                  ></div>
                  <span className="text-xs text-gray-600 mt-2">{month}</span>
                  <span className="text-xs text-gray-500">LKR {(revenue / 1000).toFixed(0)}K</span>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Status Distribution */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <PieChart className="h-5 w-5 mr-2 text-purple-600" />
              Booking Status Distribution
            </h2>
            <div className="space-y-4">
              {Object.entries(statusCounts).map(([status, count]) => {
                const percentage = ((count / totalBookings) * 100).toFixed(1);
                const colors = {
                  CONFIRM: 'bg-green-500',
                  PENDING: 'bg-yellow-500',
                  CANCELLED: 'bg-red-500'
                };
                return (
                  <div key={status}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="capitalize text-gray-700">{status}</span>
                      <span className="text-gray-600">{count} ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${colors[status as keyof typeof colors]}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Popular Halls */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Most Popular Halls</h2>
          <div className="space-y-4">
            {popularHalls.map((hall, index) => (
              <div key={hall.id} className="flex items-center space-x-4">
                <div className="text-lg font-bold text-gray-400 w-6">#{index + 1}</div>
                <img
                  src={hall.images || '/placeholder.jpg'} // fallback if no image
                  alt={hall.name}
                  className="w-12 h-12 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{hall.name}</h3>
                  <p className="text-sm text-gray-600">{hall.location}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-blue-600">{hall.hallBookingCount}</div>
                  <div className="text-xs text-gray-500">bookings</div>
                </div>
              </div>
            ))}
          </div>
        </div>

          {/* Export Options */}
         <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
           <h2 className="text-xl font-bold text-gray-900 mb-4">Export Reports</h2>
           <div className="flex flex-wrap gap-4">
             <button className="flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors">
               <TrendingUp className="h-4 w-4 mr-2" />
               Revenue Report
             </button>
             <button className="flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-md hover:bg-green-200 transition-colors">
               <Calendar className="h-4 w-4 mr-2" />
               Booking Report
             </button>
             <button className="flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200 transition-colors">
               <Users className="h-4 w-4 mr-2" />
               Customer Report
             </button>
             <button className="flex items-center px-4 py-2 bg-orange-100 text-orange-700 rounded-md hover:bg-orange-200 transition-colors">
               <Building2 className="h-4 w-4 mr-2" />
               Hall Performance
             </button>
           </div>
         </div>
      </div>
    </div>
  );
};

export default AdminReports;
