// import React, { useState } from 'react';
// import { useLanguage } from '../contexts/LanguageContext';
// import { Bell, Check, X, Calendar, CreditCard, MessageCircle, AlertCircle } from 'lucide-react';

// interface Notification {
//   id: string;
//   type: 'booking' | 'payment' | 'reminder' | 'system';
//   title: string;
//   message: string;
//   date: string;
//   read: boolean;
//   priority: 'low' | 'medium' | 'high';
// }

// const mockNotifications: Notification[] = [
//   {
//     id: '1',
//     type: 'booking',
//     title: 'Booking Confirmed',
//     message: 'Your booking for Grand Palace Hall on Feb 15, 2025 has been confirmed.',
//     date: '2025-01-10T10:30:00Z',
//     read: false,
//     priority: 'high'
//   },
//   {
//     id: '2',
//     type: 'payment',
//     title: 'Payment Successful',
//     message: 'Payment of LKR33,000 for booking #12345 has been processed successfully.',
//     date: '2025-01-10T10:25:00Z',
//     read: false,
//     priority: 'medium'
//   },
//   {
//     id: '3',
//     type: 'reminder',
//     title: 'Event Reminder',
//     message: 'Your event at Grand Palace Hall is scheduled for tomorrow at 6:00 PM.',
//     date: '2025-01-09T09:00:00Z',
//     read: true,
//     priority: 'high'
//   },
//   {
//     id: '4',
//     type: 'system',
//     title: 'New Features Available',
//     message: 'Check out our new review system and enhanced booking experience.',
//     date: '2025-01-08T14:15:00Z',
//     read: true,
//     priority: 'low'
//   }
// ];

// const Notifications: React.FC = () => {
//   const { t } = useLanguage();
//   const [notifications, setNotifications] = useState(mockNotifications);
//   const [filter, setFilter] = useState<'all' | 'unread' | 'booking' | 'payment'>('all');

//   const markAsRead = (id: string) => {
//     setNotifications(prev =>
//       prev.map(notification =>
//         notification.id === id
//           ? { ...notification, read: true }
//           : notification
//       )
//     );
//   };

//   const markAllAsRead = () => {
//     setNotifications(prev =>
//       prev.map(notification => ({ ...notification, read: true }))
//     );
//   };

//   const deleteNotification = (id: string) => {
//     setNotifications(prev => prev.filter(notification => notification.id !== id));
//   };

//   const filteredNotifications = notifications.filter(notification => {
//     switch (filter) {
//       case 'unread':
//         return !notification.read;
//       case 'booking':
//         return notification.type === 'booking';
//       case 'payment':
//         return notification.type === 'payment';
//       default:
//         return true;
//     }
//   });

//   const getNotificationIcon = (type: string) => {
//     switch (type) {
//       case 'booking':
//         return <Calendar className="h-6 w-6 text-blue-600" />;
//       case 'payment':
//         return <CreditCard className="h-6 w-6 text-green-600" />;
//       case 'reminder':
//         return <AlertCircle className="h-6 w-6 text-orange-600" />;
//       case 'system':
//         return <MessageCircle className="h-6 w-6 text-purple-600" />;
//       default:
//         return <Bell className="h-6 w-6 text-gray-600" />;
//     }
//   };

//   const getPriorityColor = (priority: string) => {
//     switch (priority) {
//       case 'high':
//         return 'border-l-red-500';
//       case 'medium':
//         return 'border-l-yellow-500';
//       default:
//         return 'border-l-gray-300';
//     }
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     const now = new Date();
//     const diffTime = Math.abs(now.getTime() - date.getTime());
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

//     if (diffDays === 1) {
//       return 'Today';
//     } else if (diffDays === 2) {
//       return 'Yesterday';
//     } else if (diffDays <= 7) {
//       return `${diffDays - 1} days ago`;
//     } else {
//       return date.toLocaleDateString();
//     }
//   };

//   const unreadCount = notifications.filter(n => !n.read).length;

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
//           <div className="flex items-center justify-between mb-4">
//             <div className="flex items-center">
//               <Bell className="h-8 w-8 text-blue-600 mr-3" />
//               <div>
//                 <h1 className="text-2xl font-bold text-gray-900">{t('notifications')}</h1>
//                 <p className="text-gray-600">
//                   {unreadCount > 0 
//                     ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}`
//                     : 'All caught up!'
//                   }
//                 </p>
//               </div>
//             </div>
//             {unreadCount > 0 && (
//               <button
//                 onClick={markAllAsRead}
//                 className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//               >
//                 <Check className="h-4 w-4 mr-2" />
//                 Mark All Read
//               </button>
//             )}
//           </div>

//           {/* Filters */}
//           <div className="flex flex-wrap gap-2">
//             {['all', 'unread', 'booking', 'payment'].map((filterType) => (
//               <button
//                 key={filterType}
//                 onClick={() => setFilter(filterType as any)}
//                 className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
//                   filter === filterType
//                     ? 'bg-blue-600 text-white'
//                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                 }`}
//               >
//                 {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
//                 {filterType === 'unread' && unreadCount > 0 && (
//                   <span className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
//                     {unreadCount}
//                   </span>
//                 )}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Notifications List */}
//         <div className="space-y-4">
//           {filteredNotifications.length > 0 ? (
//             filteredNotifications.map((notification) => (
//               <div
//                 key={notification.id}
//                 className={`bg-white rounded-xl shadow-lg border-l-4 ${getPriorityColor(notification.priority)} ${
//                   !notification.read ? 'bg-blue-50' : ''
//                 }`}
//               >
//                 <div className="p-6">
//                   <div className="flex items-start justify-between">
//                     <div className="flex items-start space-x-4">
//                       <div className="flex-shrink-0">
//                         {getNotificationIcon(notification.type)}
//                       </div>
//                       <div className="flex-1">
//                         <h3 className={`text-lg font-medium ${
//                           !notification.read ? 'text-gray-900' : 'text-gray-700'
//                         }`}>
//                           {notification.title}
//                           {!notification.read && (
//                             <span className="ml-2 w-2 h-2 bg-blue-600 rounded-full inline-block"></span>
//                           )}
//                         </h3>
//                         <p className="text-gray-600 mt-1">{notification.message}</p>
//                         <p className="text-sm text-gray-500 mt-2">
//                           {formatDate(notification.date)}
//                         </p>
//                       </div>
//                     </div>
                    
//                     <div className="flex items-center space-x-2">
//                       {!notification.read && (
//                         <button
//                           onClick={() => markAsRead(notification.id)}
//                           className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
//                           title="Mark as read"
//                         >
//                           <Check className="h-4 w-4" />
//                         </button>
//                       )}
//                       <button
//                         onClick={() => deleteNotification(notification.id)}
//                         className="p-2 text-gray-400 hover:text-red-600 transition-colors"
//                         title="Delete notification"
//                       >
//                         <X className="h-4 w-4" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div className="bg-white rounded-xl shadow-lg p-12 text-center">
//               <Bell className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//               <h3 className="text-xl font-medium text-gray-900 mb-2">No notifications</h3>
//               <p className="text-gray-600">
//                 {filter === 'all' 
//                   ? "You don't have any notifications yet."
//                   : `No ${filter} notifications found.`
//                 }
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Settings */}
//         <div className="bg-white rounded-xl shadow-lg mt-6 p-6">
//           <h2 className="text-xl font-bold text-gray-900 mb-4">Notification Settings</h2>
//           <div className="space-y-4">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h3 className="font-medium text-gray-900">Email Notifications</h3>
//                 <p className="text-sm text-gray-600">Receive notifications via email</p>
//               </div>
//               <label className="relative inline-flex items-center cursor-pointer">
//                 <input type="checkbox" className="sr-only peer" defaultChecked />
//                 <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
//               </label>
//             </div>

//             <div className="flex items-center justify-between">
//               <div>
//                 <h3 className="font-medium text-gray-900">SMS Notifications</h3>
//                 <p className="text-sm text-gray-600">Receive notifications via SMS</p>
//               </div>
//               <label className="relative inline-flex items-center cursor-pointer">
//                 <input type="checkbox" className="sr-only peer" defaultChecked />
//                 <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
//               </label>
//             </div>

//             <div className="flex items-center justify-between">
//               <div>
//                 <h3 className="font-medium text-gray-900">Push Notifications</h3>
//                 <p className="text-sm text-gray-600">Receive notifications in your browser</p>
//               </div>
//               <label className="relative inline-flex items-center cursor-pointer">
//                 <input type="checkbox" className="sr-only peer" />
//                 <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
//               </label>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Notifications;
// $$$$$$$$$$$$$$$$$ STEP0002
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Bell, Check, X, Calendar, CreditCard, MessageCircle, AlertCircle } from 'lucide-react';

interface Notification {
  id: number;
  type: 'booking' | 'payment' | 'reminder' | 'system';
  title: string;
  message: string;
  date: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
}

const Notifications: React.FC = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread' | 'booking' | 'payment'>('all');
  const [loading, setLoading] = useState(false);

  const API_URL = 'http://localhost:8085/api/notifications';

  // Map backend type to frontend type
  const mapType = (type: string): Notification['type'] => {
    switch (type) {
      case 'EMAIL': return 'booking';
      case 'SMS': return 'reminder';
      default: return 'system';
    }
  };

  // Fetch notifications
  const fetchNotifications = async () => {
    if (!user?.id) return;
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/${user.id}`);
      if (res.data) {
        const formatted: Notification[] = res.data.map((n: any) => ({
          id: n.id,
          title: n.content,
          message: n.content,
          date: n.sendDate,
          type: mapType(n.type),
          read: n.status === 'SEND',
          priority: 'medium'
        }));
        setNotifications(formatted);
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [user]);

  // Mark as read
  const markAsRead = async (id: number) => {
    try {
      const res = await axios.put(`${API_URL}/mark/${id}?status=read`);
      if (res.data.success) {
        setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
      }
    } catch (error) {
      console.error('Failed to mark notification:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await Promise.all(
        notifications.filter(n => !n.read).map(n => axios.put(`${API_URL}/mark/${n.id}?status=read`))
      );
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error('Failed to mark all as read:', error);
    }
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const filteredNotifications = notifications.filter(notification => {
    switch (filter) {
      case 'unread': return !notification.read;
      case 'booking': return notification.type === 'booking';
      case 'payment': return notification.type === 'payment';
      default: return true;
    }
  });

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'booking': return <Calendar className="h-6 w-6 text-blue-600" />;
      case 'payment': return <CreditCard className="h-6 w-6 text-green-600" />;
      case 'reminder': return <AlertCircle className="h-6 w-6 text-orange-600" />;
      case 'system': return <MessageCircle className="h-6 w-6 text-purple-600" />;
      default: return <Bell className="h-6 w-6 text-gray-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      default: return 'border-l-gray-300';
    }
  };

  const formatDate = (dateString: string) => new Date(dateString).toLocaleString();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Bell className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{t('notifications')}</h1>
                <p className="text-gray-600">
                  {unreadCount > 0
                    ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}`
                    : 'All caught up!'}
                </p>
              </div>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                <Check className="h-4 w-4 mr-2" /> Mark All Read
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {['all', 'unread', 'booking', 'payment'].map(filterType => (
              <button
                key={filterType}
                onClick={() => setFilter(filterType as any)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === filterType
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                {filterType === 'unread' && unreadCount > 0 && (
                  <span className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">{unreadCount}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center text-gray-500">Loading...</div>
          ) : filteredNotifications.length > 0 ? (
            filteredNotifications.map(notification => (
              <div
                key={notification.id}
                className={`bg-white rounded-xl shadow-lg border-l-4 ${getPriorityColor(notification.priority)} ${!notification.read ? 'bg-blue-50' : ''}`}
              >
                <div className="p-6 flex justify-between">
                  <div className="flex space-x-4">
                    {getNotificationIcon(notification.type)}
                    <div>
                      <h3 className={`text-lg font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                        {notification.title}
                        {!notification.read && <span className="ml-2 w-2 h-2 bg-blue-600 rounded-full inline-block"></span>}
                      </h3>
                      <p className="text-gray-600 mt-1">{notification.message}</p>
                      <p className="text-sm text-gray-500 mt-2">{formatDate(notification.date)}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {!notification.read && (
                      <button onClick={() => markAsRead(notification.id)} className="p-2 text-gray-400 hover:text-blue-600">
                        <Check className="h-4 w-4" />
                      </button>
                    )}
                    <button onClick={() => deleteNotification(notification.id)} className="p-2 text-gray-400 hover:text-red-600">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <Bell className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">No notifications</h3>
              <p className="text-gray-600">{filter === 'all' ? "You don't have any notifications yet." : `No ${filter} notifications found.`}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
