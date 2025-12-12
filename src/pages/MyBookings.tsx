// import React, { useState } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { mockBookings, mockHalls } from '../data/mockData';
// import { mockServices } from '../data/mockData';
// import { Calendar, MapPin, Users, DollarSign, Eye, X, Clock } from 'lucide-react';
// import Modal from '../components/UI/Modal';

// const MyBookings: React.FC = () => {
//   const { user } = useAuth();
//   const [selectedBooking, setSelectedBooking] = useState<any>(null);
//   const [showCancelModal, setShowCancelModal] = useState(false);
//   const [filter, setFilter] = useState<'all' | 'upcoming' | 'past' | 'cancelled'>('all');

//   // In a real app, this would be fetched from the backend
//   const userBookings = mockBookings.filter(booking => booking.user_id === user?.id);

//   const getBookingHall = (hallId: string) => {
//     return mockHalls.find(hall => hall.id === hallId);
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'confirmed':
//         return 'bg-green-100 text-green-800';
//       case 'pending':
//         return 'bg-yellow-100 text-yellow-800';
//       case 'cancelled':
//         return 'bg-red-100 text-red-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const getPaymentStatusColor = (status: string) => {
//     switch (status) {
//       case 'paid':
//         return 'bg-green-100 text-green-800';
//       case 'pending':
//         return 'bg-yellow-100 text-yellow-800';
//       case 'failed':
//         return 'bg-red-100 text-red-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const filteredBookings = userBookings.filter(booking => {
//     const eventDate = new Date(booking.event_date);
//     const today = new Date();
    
//     switch (filter) {
//       case 'upcoming':
//         return eventDate >= today && booking.status !== 'cancelled';
//       case 'past':
//         return eventDate < today;
//       case 'cancelled':
//         return booking.status === 'cancelled';
//       default:
//         return true;
//     }
//   });

//   const handleCancelBooking = (bookingId: string) => {
//     // In a real app, this would make an API call
//     console.log('Cancelling booking:', bookingId);
//     setShowCancelModal(false);
//     // Update booking status to cancelled
//   };

//   const canCancelBooking = (eventDate: string) => {
//     const event = new Date(eventDate);
//     const now = new Date();
//     const diffTime = event.getTime() - now.getTime();
//     const diffHours = diffTime / (1000 * 3600);
//     return diffHours > 48; // Can cancel if more than 48 hours before event
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
//           <h1 className="text-2xl font-bold text-gray-900 mb-4">My Bookings</h1>
          
//           {/* Filters */}
//           <div className="flex flex-wrap gap-2">
//             {['all', 'upcoming', 'past', 'cancelled'].map((filterType) => (
//               <button
//                 key={filterType}
//                 onClick={() => setFilter(filterType as any)}
//                 className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
//                   filter === filterType
//                     ? 'bg-blue-600 text-white'
//                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                 }`}
//               >
//                 {filterType.charAt(0).toUpperCase() + filterType.slice(1)} Bookings
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Bookings List */}
//         {filteredBookings.length > 0 ? (
//           <div className="space-y-6">
//             {filteredBookings.map((booking) => {
//               const hall = getBookingHall(booking.hall_id);
//               if (!hall) return null;

//               return (
//                 <div key={booking.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
//                   <div className="p-6">
//                     <div className="flex items-start justify-between mb-4">
//                       <div className="flex items-start space-x-4">
//                         <img
//                           src={hall.images[0]}
//                           alt={hall.name}
//                           className="w-20 h-20 object-cover rounded-lg"
//                         />
//                         <div>
//                           <h3 className="text-xl font-bold text-gray-900 mb-1">{hall.name}</h3>
//                           <div className="flex items-center text-gray-600 mb-1">
//                             <MapPin className="h-4 w-4 mr-1" />
//                             <span className="text-sm">{hall.location}</span>
//                           </div>
//                           <div className="flex items-center space-x-4 text-sm text-gray-600">
//                             <div className="flex items-center">
//                               <Calendar className="h-4 w-4 mr-1" />
//                               <span>{new Date(booking.event_date).toLocaleDateString()}</span>
//                             </div>
//                             <div className="flex items-center">
//                               <DollarSign className="h-4 w-4 mr-1" />
//                               <span>LKR{booking.total_price.toLocaleString()}</span>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
                      
//                       <div className="text-right space-y-2">
//                         <div className="flex space-x-2">
//                           <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
//                             {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
//                           </span>
//                           <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(booking.payment_status)}`}>
//                             {booking.payment_status === 'paid' ? 'Paid' : booking.payment_status.charAt(0).toUpperCase() + booking.payment_status.slice(1)}
//                           </span>
//                         </div>
//                         <div className="text-xs text-gray-500">
//                           Booking ID: {booking.id}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center space-x-4 text-sm text-gray-600">
//                         <div className="flex items-center">
//                           <Clock className="h-4 w-4 mr-1" />
//                           <span>Booked on {new Date(booking.booking_date).toLocaleDateString()}</span>
//                         </div>
//                       </div>
                      
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => setSelectedBooking(booking)}
//                           className="flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
//                         >
//                           <Eye className="h-4 w-4 mr-1" />
//                           View Details
//                         </button>
                        
//                         {booking.status === 'confirmed' && canCancelBooking(booking.event_date) && (
//                           <button
//                             onClick={() => {
//                               setSelectedBooking(booking);
//                               setShowCancelModal(true);
//                             }}
//                             className="flex items-center px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
//                           >
//                             <X className="h-4 w-4 mr-1" />
//                             Cancel
//                           </button>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         ) : (
//           <div className="bg-white rounded-xl shadow-lg p-12 text-center">
//             <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//             <h3 className="text-xl font-medium text-gray-900 mb-2">No bookings found</h3>
//             <p className="text-gray-600 mb-6">
//               {filter === 'all' 
//                 ? "You haven't made any bookings yet."
//                 : `No ${filter} bookings found.`
//               }
//             </p>
//             <button
//               onClick={() => window.location.href = '/halls'}
//               className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
//             >
//               Browse Halls
//             </button>
//           </div>
//         )}

//         {/* Booking Details Modal */}
//         {selectedBooking && !showCancelModal && (
//           <Modal
//             isOpen={true}
//             onClose={() => setSelectedBooking(null)}
//             title="Booking Details"
//             size="lg"
//           >
//             <div className="space-y-6">
//               {(() => {
//                 const hall = getBookingHall(selectedBooking.hall_id);
//                 if (!hall) return null;

//                 return (
//                   <>
//                     <div className="flex items-start space-x-4">
//                       <img
//                         src={hall.images[0]}
//                         alt={hall.name}
//                         className="w-24 h-24 object-cover rounded-lg"
//                       />
//                       <div className="flex-1">
//                         <h3 className="text-xl font-bold text-gray-900 mb-2">{hall.name}</h3>
//                         <div className="grid grid-cols-2 gap-4 text-sm">
//                           <div>
//                             <span className="text-gray-600">Location:</span>
//                             <p className="font-medium">{hall.location}</p>
//                           </div>
//                           <div>
//                             <span className="text-gray-600">Capacity:</span>
//                             <p className="font-medium">{hall.capacity} guests</p>
//                           </div>
//                           <div>
//                             <span className="text-gray-600">Event Date:</span>
//                             <p className="font-medium">{new Date(selectedBooking.event_date).toLocaleDateString()}</p>
//                           </div>
//                           <div>
//                             <span className="text-gray-600">Booking Date:</span>
//                             <p className="font-medium">{new Date(selectedBooking.booking_date).toLocaleDateString()}</p>
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="border-t pt-4">
//                       <h4 className="font-medium text-gray-900 mb-3">Payment Details</h4>
//                       <div className="grid grid-cols-2 gap-4 text-sm">
//                         <div>
//                           <span className="text-gray-600">Total Amount:</span>
//                           <p className="font-medium text-green-600">LKR{selectedBooking.total_price.toLocaleString()}</p>
//                         </div>
//                         <div>
//                           <span className="text-gray-600">Payment Status:</span>
//                           <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(selectedBooking.payment_status)}`}>
//                             {selectedBooking.payment_status.charAt(0).toUpperCase() + selectedBooking.payment_status.slice(1)}
//                           </span>
//                         </div>
//                         <div>
//                           <span className="text-gray-600">Booking Status:</span>
//                           <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedBooking.status)}`}>
//                             {selectedBooking.status.charAt(0).toUpperCase() + selectedBooking.status.slice(1)}
//                           </span>
//                         </div>
//                         <div>
//                           <span className="text-gray-600">Booking ID:</span>
//                           <p className="font-medium">{selectedBooking.id}</p>
//                         </div>
//                       </div>
//                     </div>

//                     {selectedBooking.services && selectedBooking.services.length > 0 && (
//                       <div className="border-t pt-4">
//                         <h4 className="font-medium text-gray-900 mb-3">Selected Services</h4>
//                         <div className="space-y-2">
//                           {selectedBooking.services.map((serviceId: string) => {
//                             const service = mockServices.find(s => s.id === serviceId);
//                             return service ? (
//                               <div key={serviceId} className="flex justify-between text-sm">
//                                 <span>{service.name}</span>
//                                 <span className="font-medium">LKR{service.price.toLocaleString()}</span>
//                               </div>
//                             ) : null;
//                           })}
//                         </div>
//                       </div>
//                     )}
//                   </>
//                 );
//               })()}
//             </div>
//           </Modal>
//         )}

//         {/* Cancel Booking Modal */}
//         <Modal
//           isOpen={showCancelModal}
//           onClose={() => setShowCancelModal(false)}
//           title="Cancel Booking"
//           size="md"
//         >
//           <div className="space-y-4">
//             <p className="text-gray-600">
//               Are you sure you want to cancel this booking? This action cannot be undone.
//             </p>
            
//             <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
//               <h4 className="font-medium text-yellow-800 mb-2">Cancellation Policy</h4>
//               <ul className="text-sm text-yellow-700 space-y-1">
//                 <li>• Cancellations must be made at least 48 hours before the event</li>
//                 <li>• Refund will be processed within 5-7 business days</li>
//                 <li>• Cancellation charges may apply as per terms</li>
//               </ul>
//             </div>

//             <div className="flex space-x-3">
//               <button
//                 onClick={() => setShowCancelModal(false)}
//                 className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors"
//               >
//                 Keep Booking
//               </button>
//               <button
//                 onClick={() => handleCancelBooking(selectedBooking?.id)}
//                 className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors"
//               >
//                 Cancel Booking
//               </button>
//             </div>
//           </div>
//         </Modal>
//       </div>
//     </div>
//   );
// };

// export default MyBookings;
// $$$$$$$$$$$$$$$$$$$$$$$$STEP0002 
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Booking {
  id: number;
  userId: number;
  hallId: number;
  hallName: string;
  hallLocation: string;
  eventDate: string;
  bookingDate: string;
  status?: string;
  paymentStatus?: string;
  totalPrice: number;
  services?: string[];
}

interface Hall {
  id: number;
  name: string;
  location: string;
}
interface Props {
  userId: number; // pass logged-in user's ID as prop
}
const MyBookings: React.FC<Props> = ({ userId }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [halls, setHalls] = useState<Hall[]>([]);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past' | 'cancelled'>('all');
  console.log("userId in MyBookings:", userId);


  useEffect(() => {
    if (!userId) return;
    // Fetch bookings
    fetch(`http://localhost:8085/api/bookings/user/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setBookings(data.data);
          console.log(data.data);
        }
      })
      .catch((err) => console.error("Error fetching bookings:", err));

    // Fetch halls
    fetch("http://localhost:8085/api/halls")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setHalls(data.data);
        }
      })
      .catch((err) => console.error("Error fetching halls:", err));
  }, [userId]);

  const getBookingHall = (hallId: number | string) =>
    halls.find((hall) => hall.id === Number(hallId));

  const getStatusColor = (status?: string) => {
    if (!status) return "text-gray-500";
    switch (status.toLowerCase()) {
      case "confirm":
        return "text-green-600";
      case "pending":
        return "text-yellow-600";
      case "cancelled":
        return "text-red-600";
      default:
        return "text-gray-500";
    }
  };

  const getPaymentStatusColor = (status?: string) => {
    if (!status) return "text-gray-500";
    switch (status.toLowerCase()) {
      case "paid":
        return "text-green-600";
      case "pending":
        return "text-yellow-600";
      case "failed":
        return "text-red-600";
      default:
        return "text-gray-500";
    }
  };

  // Filter bookings based on selected tab
  const filteredBookings = bookings.filter((booking) => {
    const eventDate = new Date(booking.eventDate);
    const today = new Date();

    switch (filter) {
      case "upcoming":
        return eventDate >= today && booking.status?.toLowerCase() !== "cancelled";
      case "past":
        return eventDate < today;
      case "cancelled":
        return booking.status?.toLowerCase() === "cancelled";
      default:
        return true;
    }
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>

      {/* Filter Tabs */}
      <div className="flex gap-4 mb-6">
        {["all", "upcoming", "past", "cancelled"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab as any)}
            className={`px-4 py-2 rounded-full font-medium transition-colors ${
              filter === tab
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)} Bookings
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <p>No bookings found for this category.</p>
      ) : (
        <ul className="space-y-4">
          {filteredBookings.map((booking) => {
            const hall = getBookingHall(booking.hallId);
            return (
              <li
                key={booking.id}
                className="p-4 border rounded shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-semibold">
                  {booking.hallName ?? hall?.name ?? "Hall not found"}
                </h3>
                <p className="text-sm text-gray-600">
                  Location: {booking.hallLocation ?? hall?.location ?? "N/A"}
                </p>
                <p>Date: {new Date(booking.eventDate).toLocaleDateString()}</p>
                <p>
                  Booking Date: {new Date(booking.bookingDate).toLocaleDateString()}
                </p>
                <p className={getStatusColor(booking.status)}>
                  Status: {booking.status ?? "Unknown"}
                </p>
                <p className={getPaymentStatusColor(booking.paymentStatus)}>
                  Payment: {booking.paymentStatus ?? "Unknown"}
                </p>
                <p>Total Price: LKR {booking.totalPrice.toLocaleString()}</p>

                {booking.services && booking.services.length > 0 && (
                  <p>Services: {booking.services.join(", ")}</p>
                )}

                <Link
                  to={`/booking/${booking.id}`}
                  className="text-blue-500 hover:underline mt-2 inline-block"
                >
                  View Details
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default MyBookings;
