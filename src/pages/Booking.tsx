// import React, { useState, useEffect } from 'react';
// import { useSearchParams, useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { mockHalls, mockServices } from '../data/mockData';
// import DatePicker from 'react-datepicker';
// import { Calendar, Users, MapPin, DollarSign, Check, ArrowRight } from 'lucide-react';
// import "react-datepicker/dist/react-datepicker.css";

// const Booking: React.FC = () => {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const { user } = useAuth();
  
//   const hallId = searchParams.get('hall');
//   const hall = mockHalls.find(h => h.id === hallId);
  
//   const [selectedDate, setSelectedDate] = useState<Date | null>(null);
//   const [selectedServices, setSelectedServices] = useState<string[]>([]);
//   const [guestCount, setGuestCount] = useState<number>(100);
//   const [specialRequests, setSpecialRequests] = useState<string>('');

//   useEffect(() => {
//     if (!user) {
//       navigate('/login');
//       return;
//     }
    
//     if (!hall) {
//       navigate('/halls');
//       return;
//     }
//   }, [user, hall, navigate]);

//   if (!hall || !user) {
//     return null;
//   }

//   const handleServiceToggle = (serviceId: string) => {
//     setSelectedServices(prev =>
//       prev.includes(serviceId)
//         ? prev.filter(id => id !== serviceId)
//         : [...prev, serviceId]
//     );
//   };

//   const calculateTotal = () => {
//     let total = hall.price_per_day;
//     selectedServices.forEach(serviceId => {
//       const service = mockServices.find(s => s.id === serviceId);
//       if (service) {
//         total += service.price;
//       }
//     });
//     return total;
//   };

//   const handleContinue = () => {
//     if (!selectedDate) {
//       alert('Please select a date for your event');
//       return;
//     }

//     // Store booking data in sessionStorage
//     const bookingData = {
//       hallId: hall.id,
//       hallName: hall.name,
//       eventDate: selectedDate.toISOString(),
//       selectedServices,
//       guestCount,
//       specialRequests,
//       totalAmount: calculateTotal()
//     };

//     sessionStorage.setItem('bookingData', JSON.stringify(bookingData));
//     navigate('/booking/summary');
//   };

//   // Mock unavailable dates (in a real app, this would come from the backend)
//   const unavailableDates = [
//     new Date(2025, 1, 14), // Feb 14
//     new Date(2025, 1, 20), // Feb 20
//     new Date(2025, 1, 28), // Feb 28
//   ];

//   const isDateUnavailable = (date: Date) => {
//     return unavailableDates.some(unavailableDate => 
//       date.toDateString() === unavailableDate.toDateString()
//     );
//   };

//   const selectedServicesList = selectedServices.map(id => 
//     mockServices.find(s => s.id === id)
//   ).filter(Boolean);

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Progress Bar */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
//                 1
//               </div>
//               <span className="ml-2 text-sm font-medium text-blue-600">Book Event</span>
//             </div>
//             <div className="flex-1 mx-4 h-1 bg-gray-200 rounded">
//               <div className="h-1 bg-blue-600 rounded w-1/3"></div>
//             </div>
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm font-medium">
//                 2
//               </div>
//               <span className="ml-2 text-sm font-medium text-gray-500">Review & Pay</span>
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

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Main Content */}
//           <div className="lg:col-span-2 space-y-6">
//             {/* Hall Info */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <div className="flex items-start space-x-4">
//                 <img
//                   src={hall.images[0]}
//                   alt={hall.name}
//                   className="w-24 h-24 object-cover rounded-lg"
//                 />
//                 <div className="flex-1">
//                   <h2 className="text-xl font-bold text-gray-900 mb-2">{hall.name}</h2>
//                   <div className="flex items-center text-gray-600 mb-2">
//                     <MapPin className="h-4 w-4 mr-1" />
//                     <span className="text-sm">{hall.location}</span>
//                   </div>
//                   <div className="flex items-center text-gray-600">
//                     <Users className="h-4 w-4 mr-1" />
//                     <span className="text-sm">Up to {hall.capacity} guests</span>
//                   </div>
//                 </div>
//                 <div className="text-right">
//                   <div className="text-2xl font-bold text-green-600">
//   LKR {(hall.price_per_day ?? 0).toLocaleString()}
//                   </div>
//                   <div className="text-sm text-gray-500">per day</div>
//                 </div>
//               </div>
//             </div>

//             {/* Date Selection */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
//                 <Calendar className="h-5 w-5 mr-2 text-blue-600" />
//                 Select Event Date
//               </h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <DatePicker
//                     selected={selectedDate}
//                     onChange={(date) => setSelectedDate(date)}
//                     minDate={new Date()}
//                     excludeDates={unavailableDates}
//                     filterDate={(date) => !isDateUnavailable(date)}
//                     inline
//                     className="w-full"
//                   />
//                 </div>
//                 <div>
//                   <h4 className="font-medium text-gray-900 mb-3">Selected Date</h4>
//                   {selectedDate ? (
//                     <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
//                       <div className="text-lg font-medium text-green-800">
//                         {selectedDate.toLocaleDateString('en-US', {
//                           weekday: 'long',
//                           year: 'numeric',
//                           month: 'long',
//                           day: 'numeric'
//                         })}
//                       </div>
//                       <div className="text-sm text-green-600 mt-1">
//                         <Check className="h-4 w-4 inline mr-1" />
//                         Available
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
//                       <div className="text-gray-600">Please select a date</div>
//                     </div>
//                   )}

//                   <div className="mt-4">
//                     <h4 className="font-medium text-gray-900 mb-2">Legend</h4>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
//                         <span className="text-gray-600">Available</span>
//                       </div>
//                       <div className="flex items-center">
//                         <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
//                         <span className="text-gray-600">Unavailable</span>
//                       </div>
//                       <div className="flex items-center">
//                         <div className="w-3 h-3 bg-gray-300 rounded mr-2"></div>
//                         <span className="text-gray-600">Past dates</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Guest Count */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
//                 <Users className="h-5 w-5 mr-2 text-blue-600" />
//                 Expected Guest Count
//               </h3>
//               <div className="flex items-center space-x-4">
//                 <input
//                   type="number"
//                   min="1"
//                   max={hall.capacity}
//                   value={guestCount}
//                   onChange={(e) => setGuestCount(Number(e.target.value))}
//                   className="w-32 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 />
//                 <span className="text-gray-600">guests (max {hall.capacity})</span>
//               </div>
//             </div>

//             {/* Services Selection */}<div className="bg-white rounded-xl shadow-lg p-6">
//   <h3 className="text-lg font-bold text-gray-900 mb-4">Additional Services</h3>

//     {Object.entries(
//   mockServices.reduce((acc, service) => {
//     if (!acc[service.category]) {
//       acc[service.category] = [];
//     }
//     acc[service.category].push(service);
//     return acc;
//   }, {} as Record<string, typeof mockServices>)
// ).map(([category, services]) => (
//   <div key={category} className="mb-6">
//     <h4 className="text-md font-semibold text-blue-700 mb-4">{category}</h4>
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//       {services.map((service) => (
//         <div
//           key={service.id}
//           className={`border rounded-lg p-4 cursor-pointer transition-all ${
//             selectedServices.includes(service.id)
//               ? 'border-blue-500 bg-blue-50'
//               : 'border-gray-200 hover:border-gray-300'
//           }`}
//           onClick={() => handleServiceToggle(service.id)}
//         >
//           <div className="flex items-start justify-between">
//             <div className="flex-1">
//               {/* Service Image */}
//               {service.image && (
//                 <img
//                   src={service.image}
//                   alt={service.name}
//                   className="w-full h-32 object-cover rounded-md mb-2"
//                 />
//               )}

//               {/* Price below image */}
//               <div className="text-lg font-bold text-green-600 mb-3">
//                 LKR {service.price.toLocaleString()}
//               </div>

//               <div className="flex items-center">
//                 <input
//                   type="checkbox"
//                   checked={selectedServices.includes(service.id)}
//                   onChange={() => handleServiceToggle(service.id)}
//                   className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                 />
//                 <label className="ml-3 text-sm font-medium text-gray-900">
//                   {service.name}
//                 </label>
//               </div>
//               <p className="text-sm text-gray-600 mt-1 ml-7">
//                 {service.description}
//               </p>

//               {/* ➕ Service Provider Info */}
//               {service.serviceProviderName && (
//                 <p className="text-xs text-gray-500 mt-1 ml-7">
//                   Provider: {service.serviceProviderName}
//                 </p>
//               )}
//               {service.phoneNumber && (
//                 <p className="text-xs text-gray-500 ml-7">
//                   Phone: {service.phoneNumber}
//                 </p>
//               )}
//             </div>

//             <div className="text-right ml-4 whitespace-nowrap">
//               {/* You can remove this section now or keep for alignment */}
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   </div>
// ))}



//   </div>


//             {/* Special Requests */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-lg font-bold text-gray-900 mb-4">Special Requests</h3>
//               <textarea
//                 value={specialRequests}
//                 onChange={(e) => setSpecialRequests(e.target.value)}
//                 rows={4}
//                 className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 placeholder="Any special requirements or requests for your event..."
//               />
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
//               <h3 className="text-lg font-bold text-gray-900 mb-4">Booking Summary</h3>
              
//               <div className="space-y-3 mb-6">
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Hall Rental</span>
//                   <span className="font-medium">LKR{hall.price_per_day.toLocaleString()}</span>
//                 </div>
                
//                 {selectedServicesList.map((service) => (
//                   <div key={service!.id} className="flex justify-between">
//                     <span className="text-gray-600">{service!.name}</span>
//                     <span className="font-medium">{service!.price.toLocaleString()}</span>
//                   </div>
//                 ))}
                
//                 <div className="border-t pt-3">
//                   <div className="flex justify-between text-lg font-bold">
//                     <span>Total</span>
//                     <span className="text-green-600">LKR{calculateTotal().toLocaleString()}</span>
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-4 mb-6 text-sm text-gray-600">
//                 <div>
//                   <strong>Date:</strong> {selectedDate ? selectedDate.toLocaleDateString() : 'Not selected'}
//                 </div>
//                 <div>
//                   <strong>Guests:</strong> {guestCount}
//                 </div>
//                 <div>
//                   <strong>Services:</strong> {selectedServicesList.length || 'None'}
//                 </div>
//               </div>

//               <button
//                 onClick={handleContinue}
//                 disabled={!selectedDate}
//                 className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center"
//               >
//                 Continue to Review
//                 <ArrowRight className="h-4 w-4 ml-2" />
//               </button>

//               <div className="mt-4 text-xs text-gray-500">
//                 <p>* Prices are inclusive of all taxes</p>
//                 <p>* Booking confirmation subject to availability</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Booking;

// $$$$$$$$$$$$$$$$$$ STEP 002
// import React, { useState, useEffect } from 'react';
// import { useSearchParams, useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import DatePicker from 'react-datepicker';
// import axios from 'axios';
// import { Calendar, Users, MapPin, Check, ArrowRight } from 'lucide-react';
// import 'react-datepicker/dist/react-datepicker.css';

// interface Hall {
//   id: number;
//   name: string;
//   location: string;
//   capacity: number;
//   pricePerDay: number;
//   description?: string;
//   images: string;
// }

// interface Service {
//   id: number;
//   ownerId: number | null;
//   name: string;
//   category: string;
//   description: string;
//   price: number;
//   images?: string;
//   serviceProviderName?: string;
//   phoneNumber?: string;
// }

// const Booking: React.FC = () => {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const { user } = useAuth();

//   const hallId = searchParams.get('hall');
//   const [hall, setHall] = useState<Hall | null>(null);
//   const [services, setServices] = useState<Service[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [selectedDate, setSelectedDate] = useState<Date | null>(null);
//   const [selectedServices, setSelectedServices] = useState<number[]>([]);
//   const [guestCount, setGuestCount] = useState<number>(100);
//   const [specialRequests, setSpecialRequests] = useState<string>('');

//   useEffect(() => {
//     if (!user) {
//       navigate('/login');
//       return;
//     }
//     if (!hallId) {
//       navigate('/halls');
//       return;
//     }

//     const fetchData = async () => {
//       try {
//         const hallRes = await axios.get(`http://localhost:8085/api/halls/${hallId}`);
//         setHall(hallRes.data);

//         const servicesRes = await axios.get(`http://localhost:8085/api/services?hallId=${hallId}`);
//         setServices(servicesRes.data || []);
//       } catch (err) {
//         console.error('Failed to fetch hall or services:', err);
//         navigate('/halls');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [user, hallId, navigate]);

//   if (loading) return <div className="p-8 text-center">Loading...</div>;
//   if (!hall || !user) return null;

//   const handleServiceToggle = (serviceId: number) => {
//     setSelectedServices((prev) =>
//       prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
//     );
//   };

//   const calculateTotal = () => {
//     let total = hall.pricePerDay ?? 0;
//     selectedServices.forEach((serviceId) => {
//       const service = services.find((s) => s.id === serviceId);
//       if (service) total += service.price;
//     });
//     return total;
//   };

//   const handleContinue = async () => {
//     if (!selectedDate) {
//       alert('Please select a date for your event');
//       return;
//     }

//     try {
//       // Build items array for BookingDto
//       const items = selectedServices.map((serviceId) => {
//         const svc = services.find((s) => s.id === serviceId);
//         return svc
//           ? {
//               serviceId: svc.id,
//               quantity: 1,
//               price: svc.price,
//             }
//           : null;
//       }).filter(Boolean);

//       // Prepare booking payload
//       const bookingPayload = {
//         bookingDate: new Date().toISOString(),
//         eventDate: selectedDate.toISOString().split('T')[0],
//         status: 'PENDING',
//         totalPrice: calculateTotal(),
//         hallId: hall.id,
//         userId: user.id,
//         items, // ✅ include service items
//       };

//       // Single request to backend
//       const bookingRes = await axios.post('http://localhost:8085/api/bookings', bookingPayload);
//       console.log('Booking response:', bookingRes.data);

//       const bookingId = bookingRes.data.data?.id;
//       if (!bookingId) throw new Error('Booking ID not returned');

//       // Store booking summary in sessionStorage
//       sessionStorage.setItem(
//         'bookingData',
//         JSON.stringify({
//           bookingId,
//           hallId: hall.id,
//           hallName: hall.name,
//           eventDate: selectedDate.toISOString(),
//           selectedServices,
//           guestCount,
//           specialRequests,
//           totalAmount: calculateTotal(),
//         })
//       );

//       navigate('/booking/summary');
//     } catch (err: any) {
//       console.error('Booking failed:', err);
//       alert('Booking failed: ' + (err.response?.data?.message || err.message));
//     }
//   };

//   const unavailableDates: Date[] = []; // fetch from backend if needed
//   const isDateUnavailable = (date: Date) => unavailableDates.some(d => date.toDateString() === d.toDateString());
//   const selectedServicesList = selectedServices
//     .map((id) => services.find((s) => s.id === id))
//     .filter(Boolean) as Service[];

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Progress Bar */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">1</div>
//               <span className="ml-2 text-sm font-medium text-blue-600">Book Event</span>
//             </div>
//             <div className="flex-1 mx-4 h-1 bg-gray-200 rounded">
//               <div className="h-1 bg-blue-600 rounded w-1/3"></div>
//             </div>
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm font-medium">2</div>
//               <span className="ml-2 text-sm font-medium text-gray-500">Review & Pay</span>
//             </div>
//             <div className="flex-1 mx-4 h-1 bg-gray-200 rounded"></div>
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm font-medium">3</div>
//               <span className="ml-2 text-sm font-medium text-gray-500">Confirmation</span>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Main Content */}
//           <div className="lg:col-span-2 space-y-6">
//             {/* Hall Info */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <div className="flex items-start space-x-4">
//                 <img src={hall.images.split(',')[0]} alt={hall.name} className="w-24 h-24 object-cover rounded-lg" />
//                 <div className="flex-1">
//                   <h2 className="text-xl font-bold text-gray-900 mb-2">{hall.name}</h2>
//                   <div className="flex items-center text-gray-600 mb-2"><MapPin className="h-4 w-4 mr-1" /><span className="text-sm">{hall.location}</span></div>
//                   <div className="flex items-center text-gray-600"><Users className="h-4 w-4 mr-1" /><span className="text-sm">Up to {hall.capacity} guests</span></div>
//                 </div>
//                 <div className="text-right">
//                   <div className="text-2xl font-bold text-green-600">LKR {(hall.pricePerDay ?? 0).toLocaleString()}</div>
//                   <div className="text-sm text-gray-500">per day</div>
//                 </div>
//               </div>
//             </div>

//             {/* Date Selection */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
//                 <Calendar className="h-5 w-5 mr-2 text-blue-600" />Select Event Date</h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                <div>
//                 <DatePicker
//                     selected={selectedDate}
//                     onChange={(date) => setSelectedDate(date)}
//                     minDate={new Date()}
//                     excludeDates={unavailableDates}
//                     filterDate={(date) => !isDateUnavailable(date)}
//                     inline
//                     className="w-full"
//                   />
//                 </div>
//                 <div>
//                   <h4 className="font-medium text-gray-900 mb-3">Selected Date</h4>
//                   {selectedDate ? (
//                     <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
//                       <div className="text-lg font-medium text-green-800">{selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
//                       <div className="text-sm text-green-600 mt-1"><Check className="h-4 w-4 inline mr-1" />Available</div>
//                     </div>
//                   ) : (
//                     <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
//                       <div className="text-gray-600">Please select a date</div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Guest Count */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center"><Users className="h-5 w-5 mr-2 text-blue-600" />Expected Guest Count</h3>
//               <div className="flex items-center space-x-4">
//                 <input type="number" min="1" max={hall.capacity} value={guestCount} onChange={(e) => setGuestCount(Number(e.target.value))} className="w-32 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
//                 <span className="text-gray-600">guests (max {hall.capacity})</span>
//               </div>
//             </div>

//             {/* Services Selection */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-lg font-bold text-gray-900 mb-4">Additional Services</h3>
//               {Object.entries(services.reduce((acc, service) => {
//                 if (!acc[service.category]) acc[service.category] = [];
//                 acc[service.category].push(service);
//                 return acc;
//               }, {} as Record<string, Service[]>)).map(([category, services]) => (
//                 <div key={category} className="mb-6">
//                   <h4 className="text-md font-semibold text-blue-700 mb-4">{category}</h4>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     {services.map((service) => (
//                       <div key={service.id} className={`border rounded-lg p-4 cursor-pointer transition-all ${selectedServices.includes(service.id) ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`} onClick={() => handleServiceToggle(service.id)}>
//                         <div className="flex items-start justify-between">
//                           <div className="flex-1">
//                             <img src={service.images ? `${service.images}` : '/images/defaulthall.jpg'} alt={service.name} className="w-full h-48 object-cover" />
//                             <div className="text-lg font-bold text-green-600 mb-3">LKR {service.price.toLocaleString()}</div>
//                             <div className="flex items-center">
//                               <input type="checkbox" checked={selectedServices.includes(service.id)} onChange={() => handleServiceToggle(service.id)} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
//                               <label className="ml-3 text-sm font-medium text-gray-900">{service.name}</label>
//                             </div>
//                             <p className="text-sm text-gray-600 mt-1 ml-7">{service.description}</p>
//                             {service.serviceProviderName && <p className="text-xs text-gray-500 mt-1 ml-7">Provider: {service.serviceProviderName}</p>}
//                             {service.phoneNumber && <p className="text-xs text-gray-500 ml-7">Phone: {service.phoneNumber}</p>}
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Special Requests */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-lg font-bold text-gray-900 mb-4">Special Requests</h3>
//               <textarea value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} rows={4} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Any special requirements or requests for your event..." />
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
//               <h3 className="text-lg font-bold text-gray-900 mb-4">Booking Summary</h3>
//               <div className="space-y-3 mb-6">
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Hall Rental</span>
//                   <span className="font-medium">LKR {hall.pricePerDay.toLocaleString()}</span>
//                 </div>
//                 {selectedServicesList.map((service) => (
//                   <div key={service.id} className="flex justify-between">
//                     <span className="text-gray-600">{service.name}</span>
//                     <span className="font-medium">{service.price.toLocaleString()}</span>
//                   </div>
//                 ))}
//                 <div className="border-t pt-3">
//                   <div className="flex justify-between text-lg font-bold">
//                     <span>Total</span>
//                     <span className="text-green-600">LKR {calculateTotal().toLocaleString()}</span>
//                   </div>
//                 </div>
//               </div>
//               <div className="space-y-4 mb-6 text-sm text-gray-600">
//                 <div><strong>Date:</strong> {selectedDate ? selectedDate.toLocaleDateString() : 'Not selected'}</div>
//                 <div><strong>Guests:</strong> {guestCount}</div>
//                 <div><strong>Services:</strong> {selectedServicesList.length || 'None'}</div>
//               </div>
//               <button onClick={handleContinue} disabled={!selectedDate} className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center">
//                 Continue to Review
//                 <ArrowRight className="h-4 w-4 ml-2" />
//               </button>
//               <div className="mt-4 text-xs text-gray-500">
//                 <p>* Prices are inclusive of all taxes</p>
//                 <p>* Booking confirmation subject to availability</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Booking;


// $$$$$$$$$$$$$$ STEP 0003
// src/pages/Booking.tsx
// src/pages/Booking.tsx
// import React, { useState, useEffect } from "react";
// import { useSearchParams, useNavigate } from "react-router-dom";
// import { useAuth } from "../contexts/AuthContext";
// import DatePicker from "react-datepicker";
// import axios from "axios";
// import { Calendar, Users, MapPin, Check, ArrowRight } from "lucide-react";
// import "react-datepicker/dist/react-datepicker.css";

// interface Hall {
//   id: number;
//   name: string;
//   location: string;
//   capacity: number;
//   pricePerDay: number;
//   description?: string;
//   images: string;
// }

// interface Service {
//   id: number;
//   ownerId: number | null;
//   name: string;
//   category: string;
//   description: string;
//   price: number;
//   images?: string;
//   serviceProviderName?: string;
//   phoneNumber?: string;
// }

// const Booking: React.FC = () => {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const { user } = useAuth();

//   const hallId = searchParams.get("hall");
//   const [hall, setHall] = useState<Hall | null>(null);
//   const [services, setServices] = useState<Service[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [selectedDate, setSelectedDate] = useState<Date | null>(null);
//   const [selectedServices, setSelectedServices] = useState<number[]>([]);
//   const [guestCount, setGuestCount] = useState<number>(100);
//   const [specialRequests, setSpecialRequests] = useState<string>("");

//   useEffect(() => {
//     if (!user) {
//       navigate("/login");
//       return;
//     }
//     if (!hallId) {
//       navigate("/halls");
//       return;
//     }

//     const fetchData = async () => {
//       try {
//         // ✅ Fetch hall
//         const hallRes = await axios.get(
//           `http://localhost:8085/api/halls/${hallId}`
//         );
//         setHall(hallRes.data);

//         // ✅ Fetch hall services
//         const servicesRes = await axios.get(
//           `http://localhost:8085/api/services?hallId=${hallId}`
//         );
//         setServices(servicesRes.data || []);
//       } catch (err) {
//         console.error("Failed to fetch hall or services:", err);
//         navigate("/halls");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [user, hallId, navigate]);

//   if (loading) return <div className="p-8 text-center">Loading...</div>;
//   if (!hall || !user) return null;

//   // ✅ Toggle service selection
//   const handleServiceToggle = (serviceId: number) => {
//     setSelectedServices((prev) =>
//       prev.includes(serviceId)
//         ? prev.filter((id) => id !== serviceId)
//         : [...prev, serviceId]
//     );
//   };

//   // ✅ Calculate total price
//   const calculateTotal = () => {
//     let total = hall.pricePerDay ?? 0;
//     selectedServices.forEach((serviceId) => {
//       const service = services.find((s) => s.id === serviceId);
//       if (service) total += service.price;
//     });
//     return total;
//   };

//   // ✅ Handle booking continue
//   const handleContinue = async () => {
//     if (!selectedDate) {
//       alert("Please select a date for your event");
//       return;
//     }

//     try {
//       // Build booking items
//       const items = selectedServices
//         .map((serviceId) => {
//           const svc = services.find((s) => s.id === serviceId);
//           return svc
//             ? {
//                 serviceId: svc.id,
//                 quantity: 1,
//                 price: svc.price,
//               }
//             : null;
//         })
//         .filter(Boolean);
// // Convert Date to "YYYY-MM-DD" in local time
// const formatLocalDate = (date: Date) => {
//   const year = date.getFullYear();
//   const month = String(date.getMonth() + 1).padStart(2, "0");
//   const day = String(date.getDate()).padStart(2, "0");
//   return `${year}-${month}-${day}`;
// };

//       const bookingPayload = {
//         bookingDate: new Date().toISOString(),
//         // eventDate: selectedDate.toISOString().split("T")[0],
//         eventDate:formatLocalDate(selectedDate),
//         status: "PENDING",
//         totalPrice: calculateTotal(),
//         hallId: hall.id,
//         userId: user.id,
//         items,
//       };

//       // ✅ Save booking in backend
//       const bookingRes = await axios.post(
//         "http://localhost:8085/api/bookings",
//         bookingPayload
//       );
//       console.log("Booking response:", bookingRes.data);

//       const bookingId = bookingRes.data.data?.id;
//       if (!bookingId) throw new Error("Booking ID not returned");

//       // ✅ Store in session for review
//       sessionStorage.setItem(
//         "bookingData",
//         JSON.stringify({
//           bookingId,
//           hallId: hall.id,
//           hallName: hall.name,
//           eventDate: selectedDate.toISOString(),
//           selectedServices,
//           guestCount,
//           specialRequests,
//           totalAmount: calculateTotal(),
//         })
//       );

//       navigate("/booking/summary");
//     } catch (err: any) {
//       console.error("Booking failed:", err);
//       alert(
//         "Booking failed: " +
//           (err.response?.data?.message || err.message || "Unknown error")
//       );
//     }
//   };

//   const unavailableDates: Date[] = []; // TODO: Fetch from backend if needed
//   const isDateUnavailable = (date: Date) =>
//     unavailableDates.some((d) => date.toDateString() === d.toDateString());

//   const selectedServicesList = selectedServices
//     .map((id) => services.find((s) => s.id === id))
//     .filter(Boolean) as Service[];

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* ✅ Progress Bar */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
//                 1
//               </div>
//               <span className="ml-2 text-sm font-medium text-blue-600">
//                 Book Event
//               </span>
//             </div>
//             <div className="flex-1 mx-4 h-1 bg-gray-200 rounded">
//               <div className="h-1 bg-blue-600 rounded w-1/3"></div>
//             </div>
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm font-medium">
//                 2
//               </div>
//               <span className="ml-2 text-sm font-medium text-gray-500">
//                 Review & Pay
//               </span>
//             </div>
//             <div className="flex-1 mx-4 h-1 bg-gray-200 rounded"></div>
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm font-medium">
//                 3
//               </div>
//               <span className="ml-2 text-sm font-medium text-gray-500">
//                 Confirmation
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* ✅ Main Content */}
//           <div className="lg:col-span-2 space-y-6">
//             {/* Hall Info */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <div className="flex items-start space-x-4">
//                 <img
//                   src={hall.images.split(",")[0]}
//                   alt={hall.name}
//                   className="w-24 h-24 object-cover rounded-lg"
//                 />
//                 <div className="flex-1">
//                   <h2 className="text-xl font-bold text-gray-900 mb-2">
//                     {hall.name}
//                   </h2>
//                   <div className="flex items-center text-gray-600 mb-2">
//                     <MapPin className="h-4 w-4 mr-1" />
//                     <span className="text-sm">{hall.location}</span>
//                   </div>
//                   <div className="flex items-center text-gray-600">
//                     <Users className="h-4 w-4 mr-1" />
//                     <span className="text-sm">
//                       Up to {hall.capacity} guests
//                     </span>
//                   </div>
//                 </div>
//                 <div className="text-right">
//                   <div className="text-2xl font-bold text-green-600">
//                     LKR {(hall.pricePerDay ?? 0).toLocaleString()}
//                   </div>
//                   <div className="text-sm text-gray-500">per day</div>
//                 </div>
//               </div>
//             </div>

//             {/* Date Selection */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
//                 <Calendar className="h-5 w-5 mr-2 text-blue-600" />
//                 Select Event Date
//               </h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <DatePicker
//                     selected={selectedDate}
//                     onChange={(date) => setSelectedDate(date)}
//                     minDate={new Date()}
//                     excludeDates={unavailableDates}
//                     filterDate={(date) => !isDateUnavailable(date)}
//                     inline
//                   />
//                 </div>
//                 <div>
//                   <h4 className="font-medium text-gray-900 mb-3">
//                     Selected Date
//                   </h4>
//                   {selectedDate ? (
//                     <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
//                       <div className="text-lg font-medium text-green-800">
//                         {selectedDate.toLocaleDateString("en-US", {
//                           weekday: "long",
//                           year: "numeric",
//                           month: "long",
//                           day: "numeric",
//                         })}
//                       </div>
//                       <div className="text-sm text-green-600 mt-1">
//                         <Check className="h-4 w-4 inline mr-1" />
//                         Available
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
//                       <div className="text-gray-600">Please select a date</div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Guest Count */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
//                 <Users className="h-5 w-5 mr-2 text-blue-600" />
//                 Expected Guest Count
//               </h3>
//               <div className="flex items-center space-x-4">
//                 <input
//                   type="number"
//                   min="1"
//                   max={hall.capacity}
//                   value={guestCount}
//                   onChange={(e) => setGuestCount(Number(e.target.value))}
//                   className="w-32 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 />
//                 <span className="text-gray-600">
//                   guests (max {hall.capacity})
//                 </span>
//               </div>
//             </div>

//             {/* Services Selection */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-lg font-bold text-gray-900 mb-4">
//                 Additional Services
//               </h3>
//               {Object.entries(
//                 services.reduce((acc, service) => {
//                   if (!acc[service.category]) acc[service.category] = [];
//                   acc[service.category].push(service);
//                   return acc;
//                 }, {} as Record<string, Service[]>)
//               ).map(([category, services]) => (
//                 <div key={category} className="mb-6">
//                   <h4 className="text-md font-semibold text-blue-700 mb-4">
//                     {category}
//                   </h4>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     {services.map((service) => (
//                       <div
//                         key={service.id}
//                         className={`border rounded-lg p-4 cursor-pointer transition-all ${
//                           selectedServices.includes(service.id)
//                             ? "border-blue-500 bg-blue-50"
//                             : "border-gray-200 hover:border-gray-300"
//                         }`}
//                         onClick={() => handleServiceToggle(service.id)}
//                       >
//                         <img
//                           src={
//                             service.images
//                               ? `${service.images}`
//                               : "/images/defaulthall.jpg"
//                           }
//                           alt={service.name}
//                           className="w-full h-48 object-cover"
//                         />
//                         <div className="text-lg font-bold text-green-600 mb-3">
//                           LKR {service.price.toLocaleString()}
//                         </div>
//                         <div className="flex items-center">
//                           <input
//                             type="checkbox"
//                             checked={selectedServices.includes(service.id)}
//                             onChange={() => handleServiceToggle(service.id)}
//                             className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                           />
//                           <label className="ml-3 text-sm font-medium text-gray-900">
//                             {service.name}
//                           </label>
//                         </div>
//                         <p className="text-sm text-gray-600 mt-1 ml-7">
//                           {service.description}
//                         </p>
//                         {service.serviceProviderName && (
//                           <p className="text-xs text-gray-500 mt-1 ml-7">
//                             Provider: {service.serviceProviderName}
//                           </p>
//                         )}
//                         {service.phoneNumber && (
//                           <p className="text-xs text-gray-500 ml-7">
//                             Phone: {service.phoneNumber}
//                           </p>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Special Requests */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <h3 className="text-lg font-bold text-gray-900 mb-4">
//                 Special Requests
//               </h3>
//               <textarea
//                 value={specialRequests}
//                 onChange={(e) => setSpecialRequests(e.target.value)}
//                 rows={4}
//                 className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 placeholder="Any special requirements or requests for your event..."
//               />
//             </div>
//           </div>

//           {/* ✅ Sidebar Summary */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
//               <h3 className="text-lg font-bold text-gray-900 mb-4">
//                 Booking Summary
//               </h3>
//               <div className="space-y-3 mb-6">
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Hall Rental</span>
//                   <span className="font-medium">
//                     LKR {hall.pricePerDay.toLocaleString()}
//                   </span>
//                 </div>
//                 {selectedServicesList.map((service) => (
//                   <div key={service.id} className="flex justify-between">
//                     <span className="text-gray-600">{service.name}</span>
//                     <span className="font-medium">
//                       {service.price.toLocaleString()}
//                     </span>
//                   </div>
//                 ))}
//                 <div className="border-t pt-3">
//                   <div className="flex justify-between text-lg font-bold">
//                     <span>Total</span>
//                     <span className="text-green-600">
//                       LKR {calculateTotal().toLocaleString()}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//               <div className="space-y-4 mb-6 text-sm text-gray-600">
//                 <div>
//                   <strong>Date:</strong>{" "}
//                   {selectedDate ? selectedDate.toLocaleDateString() : "Not selected"}
//                 </div>
//                 <div>
//                   <strong>Guests:</strong> {guestCount}
//                 </div>
//                 <div>
//                   <strong>Services:</strong> {selectedServicesList.length || "None"}
//                 </div>
//               </div>
//               <button
//                 onClick={handleContinue}
//                 disabled={!selectedDate}
//                 className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center"
//               >
//                 Continue to Review
//                 <ArrowRight className="h-4 w-4 ml-2" />
//               </button>
//               <div className="mt-4 text-xs text-gray-500">
//                 <p>* Prices are inclusive of all taxes</p>
//                 <p>* Booking confirmation subject to availability</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Booking;

// STEP0004
// src/pages/Booking.tsx
// src/pages/Booking.tsx
import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import DatePicker from "react-datepicker";
import axios from "axios";
import { Calendar, Users, MapPin, Check } from "lucide-react";
import "react-datepicker/dist/react-datepicker.css";

// ---------- Types ----------
interface Hall {
  id: number;
  name: string;
  location: string;
  capacity: number;
  pricePerDay: number;
  description?: string;
  images: string;
}

interface Service {
  id: number;
  ownerId: number | null;
  name: string;
  category: string;
  description: string;
  price: number;
  images?: string;
  serviceProviderName?: string;
  phoneNumber?: string;
}

interface BookingRes {
  id: number;
  eventDate: string; // YYYY-MM-DD
  status: "CANCELLED" | "CONFIRM" | "PENDING";
}

// ---------- Component ----------
const Booking: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const hallId = searchParams.get("hall");

  const [hall, setHall] = useState<Hall | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [guestCount, setGuestCount] = useState<number>(100);
  const [specialRequests, setSpecialRequests] = useState<string>("");

  const [unavailableDates, setUnavailableDates] = useState<Date[]>([]);

  // ---------- Fetch Data ----------
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (!hallId) {
      navigate("/halls");
      return;
    }

    const fetchData = async () => {
      try {
        // ✅ Hall
        const hallRes = await axios.get(
          `http://localhost:8085/api/halls/${hallId}`
        );
        setHall(hallRes.data);

        // ✅ Services
        const servicesRes = await axios.get(
          `http://localhost:8085/api/services?hallId=${hallId}`
        );
        setServices(servicesRes.data || []);

        // ✅ Bookings → unavailable dates
        const bookingsRes = await axios.get<{ data: BookingRes[] }>(
          `http://localhost:8085/api/bookings?hallId=${hallId}`
        );
        const bookings = Array.isArray(bookingsRes.data)
          ? bookingsRes.data
          : bookingsRes.data.data;

        const dates = bookings
          .filter((b) => b.status !== "CANCELLED")
          .map((b) => new Date(b.eventDate));
        setUnavailableDates(dates);
      } catch (err) {
        console.error("Failed to fetch hall, services, or bookings:", err);
        navigate("/halls");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, hallId, navigate]);

  // ---------- Helpers ----------
  const handleServiceToggle = (serviceId: number) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const calculateTotal = () => {
    let total = hall?.pricePerDay ?? 0;
    selectedServices.forEach((serviceId) => {
      const service = services.find((s) => s.id === serviceId);
      if (service) total += service.price;
    });
    return total;
  };

  const formatLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const isDateUnavailable = (date: Date) =>
    unavailableDates.some((d) => date.toDateString() === d.toDateString());

  const handleContinue = async () => {
    if (!selectedDate) {
      alert("Please select a date for your event");
      return;
    }
    if (isDateUnavailable(selectedDate)) {
      alert("This date is not available. Please select another date.");
      return;
    }

    try {
      const items = selectedServices
        .map((serviceId) => {
          const svc = services.find((s) => s.id === serviceId);
          return svc
            ? { serviceId: svc.id, quantity: 1, price: svc.price }
            : null;
        })
        .filter(Boolean);

      const bookingPayload = {
        bookingDate: new Date().toISOString(),
        eventDate: formatLocalDate(selectedDate),
        status: "PENDING",
        totalPrice: calculateTotal(),
        hallId: hall?.id,
        userId: user?.id,
        items,
      };

      const bookingRes = await axios.post(
        "http://localhost:8085/api/bookings",
        bookingPayload
      );

      const bookingId = bookingRes.data.data?.id;
      if (!bookingId) throw new Error("Booking ID not returned");

      // Store in session for review
      sessionStorage.setItem(
        "bookingData",
        JSON.stringify({
          bookingId,
          hallId: hall?.id,
          hallName: hall?.name,
          eventDate: selectedDate.toISOString(),
          selectedServices,
          guestCount,
          specialRequests,
          totalAmount: calculateTotal(),
        })
      );

      navigate("/booking/summary");
    } catch (err: any) {
      console.error("Booking failed:", err);
      alert(
        "Booking failed: " +
          (err.response?.data?.message || err.message || "Unknown error")
      );
    }
  };

  const selectedServicesList = selectedServices
    .map((id) => services.find((s) => s.id === id))
    .filter(Boolean) as Service[];

  // ---------- Render ----------
  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (!hall || !user) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ✅ Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                1
              </div>
              <span className="ml-2 text-sm font-medium text-blue-600">
                Book Event
              </span>
            </div>
            <div className="flex-1 mx-4 h-1 bg-gray-200 rounded">
              <div className="h-1 bg-blue-600 rounded w-1/3"></div>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm font-medium">
                2
              </div>
              <span className="ml-2 text-sm font-medium text-gray-500">
                Review & Pay
              </span>
            </div>
            <div className="flex-1 mx-4 h-1 bg-gray-200 rounded"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm font-medium">
                3
              </div>
              <span className="ml-2 text-sm font-medium text-gray-500">
                Confirmation
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ✅ Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hall Info */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start space-x-4">
                <img
                  src={hall.images.split(",")[0]}
                  alt={hall.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    {hall.name}
                  </h2>
                  <div className="flex items-center text-gray-600 mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{hall.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-1" />
                    <span className="text-sm">
                      Up to {hall.capacity} guests
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">
                    LKR {(hall.pricePerDay ?? 0).toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-500">per day</div>
                </div>
              </div>
            </div>

            {/* Date Selection */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                Select Event Date
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <DatePicker
                    selected={selectedDate}
                    onChange={(date) => setSelectedDate(date)}
                    minDate={new Date()}
                    inline
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">
                    Selected Date
                  </h4>
                  {selectedDate ? (
                    <div
                      className={`p-4 border rounded-lg ${
                        isDateUnavailable(selectedDate)
                          ? "bg-red-50 border-red-200"
                          : "bg-green-50 border-green-200"
                      }`}
                    >
                      <div
                        className={`text-lg font-medium ${
                          isDateUnavailable(selectedDate)
                            ? "text-red-800"
                            : "text-green-800"
                        }`}
                      >
                        {selectedDate.toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                      <div
                        className={`text-sm mt-1 flex items-center ${
                          isDateUnavailable(selectedDate)
                            ? "text-red-600"
                            : "text-green-600"
                        }`}
                      >
                        {isDateUnavailable(selectedDate) ? (
                          <>
                            <span className="mr-1">❌</span> Not Available
                          </>
                        ) : (
                          <>
                            <Check className="h-4 w-4 inline mr-1" /> Available
                          </>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="text-gray-600">Please select a date</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Guest Count */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Users className="h-5 w-5 mr-2 text-blue-600" />
                Expected Guest Count
              </h3>
              <div className="flex items-center space-x-4">
                <input
                  type="number"
                  min="1"
                  max={hall.capacity}
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-32 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <span className="text-gray-600">
                  guests (max {hall.capacity})
                </span>
              </div>
            </div>

            {/* Services Selection */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Additional Services
              </h3>
              {Object.entries(
                services.reduce((acc, service) => {
                  if (!acc[service.category]) acc[service.category] = [];
                  acc[service.category].push(service);
                  return acc;
                }, {} as Record<string, Service[]>)
              ).map(([category, services]) => (
                <div key={category} className="mb-6">
                  <h4 className="text-md font-semibold text-blue-700 mb-4">
                    {category}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {services.map((service) => (
                      <div
                        key={service.id}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          selectedServices.includes(service.id)
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => handleServiceToggle(service.id)}
                      >
                        <img
                          src={
                            service.images
                              ? `${service.images}`
                              : "/images/defaulthall.jpg"
                          }
                          alt={service.name}
                          className="w-full h-48 object-cover"
                        />
                        <div className="text-lg font-bold text-green-600 mb-3">
                          LKR {service.price.toLocaleString()}
                        </div>
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedServices.includes(service.id)}
                            onChange={() => handleServiceToggle(service.id)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <label className="ml-3 text-sm font-medium text-gray-900">
                            {service.name}
                          </label>
                        </div>
                        <p className="text-sm text-gray-600 mt-1 ml-7">
                          {service.description}
                        </p>
                        {service.serviceProviderName && (
                          <p className="text-xs text-gray-500 mt-1 ml-7">
                            Provider: {service.serviceProviderName}
                          </p>
                        )}
                        {service.phoneNumber && (
                          <p className="text-xs text-gray-500 ml-7">
                            Phone: {service.phoneNumber}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Special Requests */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Special Requests
              </h3>
              <textarea
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                rows={4}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Any special requirements or requests for your event..."
              />
            </div>
          </div>

          {/* ✅ Sidebar Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Booking Summary
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Hall Rental</span>
                  <span className="font-medium">
                    LKR {hall.pricePerDay.toLocaleString()}
                  </span>
                </div>
                {selectedServicesList.map((service) => (
                  <div key={service.id} className="flex justify-between">
                    <span className="text-gray-600">{service.name}</span>
                    <span className="font-medium">
                      LKR {service.price.toLocaleString()}
                    </span>
                  </div>
                ))}
                <div className="border-t pt-3">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>LKR {calculateTotal().toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={handleContinue}
                className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Continue to Review
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
