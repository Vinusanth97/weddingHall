// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { mockServices } from '../data/mockData';
// import { Calendar, Users, MapPin, DollarSign, Edit, ArrowLeft, ArrowRight } from 'lucide-react';

// interface BookingData {
//   hallId: string;
//   hallName: string;
//   eventDate: string;
//   selectedServices: string[];
//   guestCount: number;
//   specialRequests: string;
//   totalAmount: number;
// }

// const BookingSummary: React.FC = () => {
//   const navigate = useNavigate();
//   const { user } = useAuth();
//   const [bookingData, setBookingData] = useState<BookingData | null>(null);

//   useEffect(() => {
//     if (!user) {
//       navigate('/login');
//       return;
//     }

//     const data = sessionStorage.getItem('bookingData');
//     if (!data) {
//       navigate('/halls');
//       return;
//     }

//     setBookingData(JSON.parse(data));
//   }, [user, navigate]);

//   if (!bookingData || !user) {
//     return null;
//   }

//   const selectedServicesList = bookingData.selectedServices.map(id => 
//     mockServices.find(s => s.id === id)
//   ).filter(Boolean);

//   const handleProceedToPayment = () => {
//     navigate('/payment');
//   };

//   const handleGoBack = () => {
//     navigate(-1);
//   };

//   const eventDate = new Date(bookingData.eventDate);
//   const bookingDate = new Date()

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Progress Bar */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
//                 ✓
//               </div>
//               <span className="ml-2 text-sm font-medium text-green-600">Book Event</span>
//             </div>
//             <div className="flex-1 mx-4 h-1 bg-green-600 rounded"></div>
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
//                 2
//               </div>
//               <span className="ml-2 text-sm font-medium text-blue-600">Review & Pay</span>
//             </div>
//             <div className="flex-1 mx-4 h-1 bg-gray-200 rounded"></div>
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm font-medium">
//                 3
//               </div>
//               <span className="ml-2 text-sm font-medium text-gray-500">Confirmation</span>
//             </div>
//           </div>
//         </div>

//         {/* Header */}
//         <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
//           <h1 className="text-2xl font-bold text-gray-900 mb-2">Review Your Booking</h1>
//           <p className="text-gray-600">Please review all details before proceeding to payment</p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Main Content */}
//           <div className="lg:col-span-2 space-y-6">
//             {/* Event Details */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <div className="flex items-center justify-between mb-4">
//                 <h2 className="text-xl font-bold text-gray-900">Event Details</h2>
//                 <button
//                   onClick={() => navigate('/booking')}
//                   className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
//                 >
//                   <Edit className="h-4 w-4 mr-1" />
//                   Edit
//                 </button>
//               </div>

//               <div className="space-y-4">
//                 <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                   <MapPin className="h-6 w-6 text-blue-600 mr-3" />
//                   <div>
//                     <p className="font-medium text-gray-900">{bookingData.hallName}</p>
//                     <p className="text-sm text-gray-600">Venue</p>
//                   </div>
//                 </div>

//                 <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                   <Calendar className="h-6 w-6 text-green-600 mr-3" />
//                   <div>
//                     <p className="font-medium text-gray-900">
//                       {eventDate.toLocaleDateString('en-US', {
//                         weekday: 'long',
//                         year: 'numeric',
//                         month: 'long',
//                         day: 'numeric'
//                       })}
//                     </p>
//                     <p className="text-sm text-gray-600">Event Date</p>
//                   </div>
//                 </div>
//                 <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                  
//                 <Calendar className="h-6 w-6 text-blue-600 mr-3" />
//                 <div>
//                   <p className="font-medium text-gray-900">
//                     {bookingDate.toLocaleString('en-US', {
//                       weekday: 'long',
//                       year: 'numeric',
//                       month: 'long',
//                       day: 'numeric',
//                       hour: '2-digit',
//                       minute: '2-digit',
//                       hour12: true
//                     })}
//                   </p>
//                   <p className="text-sm text-gray-600">Booking Date & Time</p>
//                 </div>
//               </div>

                
                

//                 <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                   <Users className="h-6 w-6 text-purple-600 mr-3" />
//                   <div>
//                     <p className="font-medium text-gray-900">{bookingData.guestCount} guests</p>
//                     <p className="text-sm text-gray-600">Expected Attendance</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Customer Information */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h2 className="text-xl font-bold text-gray-900 mb-4">Customer Information</h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
//                   <p className="text-gray-900">{user.username}</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
//                   <p className="text-gray-900">{user.email}</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
//                   <p className="text-gray-900">{user.phone}</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
//                   <p className="text-gray-900">{user.address}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Selected Services */}
//             {selectedServicesList.length > 0 && (
//               <div className="bg-white rounded-xl shadow-lg p-6">
//                 <h2 className="text-xl font-bold text-gray-900 mb-4">Selected Services</h2>
//                 <div className="space-y-3">
//                   {selectedServicesList.map((service) => (
//                     <div key={service!.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
//                       <div>
//                         <h3 className="font-medium text-gray-900">{service!.name}</h3>
//                         <p className="text-sm text-gray-600">{service!.description}</p>
//                         <p className="text-xs text-gray-500 mt-1">Category: {service!.category}</p>
//                       </div>
//                       <div className="text-right">
//                         <p className="font-bold text-green-600">LKR{service!.price.toLocaleString()}</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Special Requests */}
//             {bookingData.specialRequests && (
//               <div className="bg-white rounded-xl shadow-lg p-6">
//                 <h2 className="text-xl font-bold text-gray-900 mb-4">Special Requests</h2>
//                 <div className="p-4 bg-gray-50 rounded-lg">
//                   <p className="text-gray-700">{bookingData.specialRequests}</p>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Sidebar */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
//               <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Summary</h3>
              
//               <div className="space-y-3 mb-6">
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Hall Rental (1 day)</span>
//                   <span className="font-medium">LKR{(bookingData.totalAmount - selectedServicesList.reduce((total, service) => total + service!.price, 0)).toLocaleString()}</span>
//                 </div>
                
//                 {selectedServicesList.map((service) => (
//                   <div key={service!.id} className="flex justify-between">
//                     <span className="text-gray-600">{service!.name}</span>
//                     <span className="font-medium">LKR{service!.price.toLocaleString()}</span>
//                   </div>
//                 ))}
                
//                 <div className="border-t pt-3">
//                   <div className="flex justify-between">
//                     <span className="text-gray-600">Subtotal</span>
//                     <span className="font-medium">LKR{bookingData.totalAmount.toLocaleString()}</span>
//                   </div>
//                   <div className="flex justify-between mt-2">
//                     <span className="text-gray-600">Tax (18% GST)</span>
//                     <span className="font-medium">LKR{Math.round(bookingData.totalAmount * 0.18).toLocaleString()}</span>
//                   </div>
//                 </div>
                
//                 <div className="border-t pt-3">
//                   <div className="flex justify-between text-lg font-bold">
//                     <span>Total Amount</span>
//                     <span className="text-green-600">LKR{Math.round(bookingData.totalAmount * 1.18).toLocaleString()}</span>
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-3">
//                 <button
//                   onClick={handleProceedToPayment}
//                   className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium flex items-center justify-center"
//                 >
//                   Proceed to Payment
//                   <ArrowRight className="h-4 w-4 ml-2" />
//                 </button>
                
//                 <button
//                   onClick={handleGoBack}
//                   className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-md hover:bg-gray-200 transition-colors font-medium flex items-center justify-center"
//                 >
//                   <ArrowLeft className="h-4 w-4 mr-2" />
//                   Go Back
//                 </button>
//               </div>

//               <div className="mt-6 pt-6 border-t border-gray-200">
//                 <h4 className="font-medium text-gray-900 mb-3">Booking Terms</h4>
//                 <div className="space-y-2 text-xs text-gray-600">
//                   <p>• Full payment required to confirm booking</p>
//                   <p>• Cancellation must be made 48 hours before event</p>
//                   <p>• Security deposit may be required on arrival</p>
//                   <p>• All decorations must be approved in advance</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BookingSummary;
// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@sTEP002
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, Users, MapPin, Edit, ArrowLeft, ArrowRight } from 'lucide-react';
import axios from 'axios';

interface BookingData {
  id: string;
  hallId: string;
  hallName: string;
  eventDate: string;
  guestCount: number;
  specialRequests: string;
  totalAmount: number;
}

interface BookingServiceItemDto {
  id: number;
  bookingId: number;
  serviceId: number;
  name: string;
  description: string;
  category: string;
  price: number;
  quantity: number;
}

const BookingSummary: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [selectedServicesList, setSelectedServicesList] = useState<BookingServiceItemDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Load booking + services from session
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const data = sessionStorage.getItem('bookingData');
    if (!data) {
      navigate('/halls');
      return;
    }

    const parsedBooking = JSON.parse(data) as BookingData;
    setBookingData(parsedBooking);

    // Fetch services linked to this booking (if any)
    axios
      .get(`http://localhost:8085/api/booking-service-items/booking/${parsedBooking.id}`)
      .then((res) => setSelectedServicesList(res.data.data || []))
      .catch((err) => console.error('Failed to fetch services:', err));
  }, [user, navigate]);

  if (!bookingData || !user) return null;

  const eventDate = new Date(bookingData.eventDate);
  const bookingDate = new Date();

  const servicesTotal = selectedServicesList.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );
  const hallAmount = bookingData.totalAmount - servicesTotal;
  const tax = Math.round(bookingData.totalAmount * 0.18);
  const totalWithTax = Math.round(bookingData.totalAmount * 1.18);

  // Fake payment gateway simulation
  // const fakePayment = async () => {
  //   return new Promise<boolean>((resolve) => {
  //     setTimeout(() => resolve(Math.random() > 0.3), 500); // 70% success rate
  //   });
  // };

  const handleProceedToPayment = async () => {
  setLoading(true);

  try {
    // always mark payment as success for now
    const paymentSuccess = true;

    if (paymentSuccess) {
      navigate('/payment');
    }
  } catch (error) {
    console.error('Booking error:', error);
  } finally {
    setLoading(false);
  }
};



  const handleGoBack = () => navigate(-1);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-medium">✓</div>
              <span className="ml-2 text-sm font-medium text-green-600">Book Event</span>
            </div>
            <div className="flex-1 mx-4 h-1 bg-green-600 rounded"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">2</div>
              <span className="ml-2 text-sm font-medium text-blue-600">Review & Pay</span>
            </div>
            <div className="flex-1 mx-4 h-1 bg-gray-200 rounded"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm font-medium">3</div>
              <span className="ml-2 text-sm font-medium text-gray-500">Confirmation</span>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Review Your Booking</h1>
          <p className="text-gray-600">Please review all details before proceeding to payment</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Event Details */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Event Details</h2>
                <button onClick={() => navigate('/booking')} className="flex items-center text-blue-600 hover:text-blue-700 transition-colors">
                  <Edit className="h-4 w-4 mr-1" /> Edit
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <MapPin className="h-6 w-6 text-blue-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">{bookingData.hallName}</p>
                    <p className="text-sm text-gray-600">Venue</p>
                  </div>
                </div>

                <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <Calendar className="h-6 w-6 text-green-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {eventDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                    <p className="text-sm text-gray-600">Event Date</p>
                  </div>
                </div>

                <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <Calendar className="h-6 w-6 text-blue-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {bookingDate.toLocaleString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true,
                      })}
                    </p>
                    <p className="text-sm text-gray-600">Booking Date & Time</p>
                  </div>
                </div>

                <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <Users className="h-6 w-6 text-purple-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">{bookingData.guestCount} guests</p>
                    <p className="text-sm text-gray-600">Expected Attendance</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Info */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Customer Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Name</label><p className="text-gray-900">{user.username}</p></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Email</label><p className="text-gray-900">{user.email}</p></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Phone</label><p className="text-gray-900">{user.phone}</p></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Address</label><p className="text-gray-900">{user.address}</p></div>
              </div>
            </div>

            {/* Services */}
            {selectedServicesList.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Selected Services</h2>
                <div className="space-y-3">
                  {selectedServicesList.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.description}</p>
                        <p className="text-xs text-gray-500 mt-1">Category: {item.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">LKR{(item.price * (item.quantity || 1)).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Special Requests */}
            {bookingData.specialRequests && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Special Requests</h2>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700">{bookingData.specialRequests}</p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Hall Rental (1 day)</span>
                  <span className="font-medium">LKR{hallAmount.toLocaleString()}</span>
                </div>

                {selectedServicesList.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span className="text-gray-600">{item.name} x {item.quantity}</span>
                    <span className="font-medium">LKR{(item.price * (item.quantity || 1)).toLocaleString()}</span>
                  </div>
                ))}

                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">LKR{bookingData.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-gray-600">Tax (18% GST)</span>
                    <span className="font-medium">LKR{tax.toLocaleString()}</span>
                  </div>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount</span>
                    <span className="text-green-600">LKR{totalWithTax.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleProceedToPayment}
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium flex items-center justify-center disabled:bg-gray-400"
                >
                  {loading ? 'Processing...' : 'Proceed to Payment'}
                  {!loading && <ArrowRight className="h-4 w-4 ml-2" />}
                </button>
                
                <button
                  onClick={handleGoBack}
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-md hover:bg-gray-200 transition-colors font-medium flex items-center justify-center"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Go Back
                </button>
              </div>

              {message && (
                <div className={`mt-4 p-3 text-center rounded-md text-sm font-medium ${
                  message.includes('Successful') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {message}
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-gray-200 text-xs text-gray-600 space-y-2">
                <p>• Full payment required to confirm booking</p>
                <p>• Cancellation must be made 48 hours before event</p>
                <p>• Security deposit may be required on arrival</p>
                <p>• All decorations must be approved in advance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
