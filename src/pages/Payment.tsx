// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { mockServices } from '../data/mockData';
// import { CreditCard, Shield, Lock, CheckCircle, ArrowLeft } from 'lucide-react';

// const Payment: React.FC = () => {
//   const navigate = useNavigate();
//   const { user } = useAuth();
//   const [bookingData, setBookingData] = useState<any>(null);
//   const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking'>('card');
//   const [paymentData, setPaymentData] = useState({
//     cardNumber: '',
//     expiryDate: '',
//     cvv: '',
//     nameOnCard: '',
//     upiId: '',
//     bank: ''
//   });
//   const [processing, setProcessing] = useState(false);
//   const [paymentSuccess, setPaymentSuccess] = useState(false);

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

//   const selectedServicesList = bookingData.selectedServices.map((id: string) => 
//     mockServices.find(s => s.id === id)
//   ).filter(Boolean);

//   const totalWithTax = Math.round(bookingData.totalAmount * 1.18);

//   const handlePaymentSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setProcessing(true);

//     // Simulate payment processing
//     setTimeout(() => {
//       setProcessing(false);
//       setPaymentSuccess(true);
      
//       // Store booking confirmation data
//       const confirmationData = {
//         ...bookingData,
//         bookingId: 'BK' + Date.now(),
//         paymentId: 'PAY' + Date.now(),
//         totalWithTax,
//         paymentMethod,
//         paymentDate: new Date().toISOString(),
//         status: 'confirmed'
//       };
      
//       sessionStorage.setItem('bookingConfirmation', JSON.stringify(confirmationData));
      
//       // Redirect to success page after 2 seconds
//       setTimeout(() => {
//         navigate('/booking/confirmation');
//       }, 2000);
//     }, 3000);
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setPaymentData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   if (paymentSuccess) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-md">
//           <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
//           <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
//           <p className="text-gray-600 mb-4">Your booking has been confirmed. Redirecting...</p>
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
//         </div>
//       </div>
//     );
//   }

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
//               <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
//                 ✓
//               </div>
//               <span className="ml-2 text-sm font-medium text-green-600">Review & Pay</span>
//             </div>
//             <div className="flex-1 mx-4 h-1 bg-blue-600 rounded"></div>
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
//                 3
//               </div>
//               <span className="ml-2 text-sm font-medium text-blue-600">Payment</span>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Payment Form */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <div className="flex items-center mb-6">
//                 <Shield className="h-6 w-6 text-green-600 mr-2" />
//                 <h2 className="text-xl font-bold text-gray-900">Secure Payment</h2>
//                 <Lock className="h-4 w-4 text-gray-400 ml-2" />
//               </div>

//               {/* Payment Methods */}
//               <div className="mb-6">
//                 <h3 className="text-lg font-medium text-gray-900 mb-4">Choose Payment Method</h3>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   <button
//                     type="button"
//                     onClick={() => setPaymentMethod('card')}
//                     className={`p-4 border rounded-lg text-center transition-all ${
//                       paymentMethod === 'card'
//                         ? 'border-blue-500 bg-blue-50 text-blue-700'
//                         : 'border-gray-200 hover:border-gray-300'
//                     }`}
//                   >
//                     <CreditCard className="h-6 w-6 mx-auto mb-2" />
//                     <span className="font-medium">Credit/Debit Card</span>
//                   </button>
                  
//                   <button
//                     type="button"
//                     onClick={() => setPaymentMethod('upi')}
//                     className={`p-4 border rounded-lg text-center transition-all ${
//                       paymentMethod === 'upi'
//                         ? 'border-blue-500 bg-blue-50 text-blue-700'
//                         : 'border-gray-200 hover:border-gray-300'
//                     }`}
//                   >
//                     <div className="h-6 w-6 mx-auto mb-2 bg-orange-500 rounded text-white text-xs flex items-center justify-center">
//                       UPI
//                     </div>
//                     <span className="font-medium">UPI Payment</span>
//                   </button>
                  
//                   <button
//                     type="button"
//                     onClick={() => setPaymentMethod('netbanking')}
//                     className={`p-4 border rounded-lg text-center transition-all ${
//                       paymentMethod === 'netbanking'
//                         ? 'border-blue-500 bg-blue-50 text-blue-700'
//                         : 'border-gray-200 hover:border-gray-300'
//                     }`}
//                   >
//                     <div className="h-6 w-6 mx-auto mb-2 bg-blue-500 rounded text-white text-xs flex items-center justify-center">
//                       NB
//                     </div>
//                     <span className="font-medium">Net Banking</span>
//                   </button>
//                 </div>
//               </div>

//               <form onSubmit={handlePaymentSubmit}>
//                 {paymentMethod === 'card' && (
//                   <div className="space-y-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">
//                         Card Number
//                       </label>
//                       <input
//                         type="text"
//                         name="cardNumber"
//                         value={paymentData.cardNumber}
//                         onChange={handleInputChange}
//                         placeholder="1234 5678 9012 3456"
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         required
//                       />
//                     </div>
                    
//                     <div className="grid grid-cols-2 gap-4">
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Expiry Date
//                         </label>
//                         <input
//                           type="text"
//                           name="expiryDate"
//                           value={paymentData.expiryDate}
//                           onChange={handleInputChange}
//                           placeholder="MM/YY"
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                           required
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           CVV
//                         </label>
//                         <input
//                           type="text"
//                           name="cvv"
//                           value={paymentData.cvv}
//                           onChange={handleInputChange}
//                           placeholder="123"
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                           required
//                         />
//                       </div>
//                     </div>
                    
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">
//                         Name on Card
//                       </label>
//                       <input
//                         type="text"
//                         name="nameOnCard"
//                         value={paymentData.nameOnCard}
//                         onChange={handleInputChange}
//                         placeholder="John Doe"
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         required
//                       />
//                     </div>
//                   </div>
//                 )}

//                 {paymentMethod === 'upi' && (
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       UPI ID
//                     </label>
//                     <input
//                       type="text"
//                       name="upiId"
//                       value={paymentData.upiId}
//                       onChange={handleInputChange}
//                       placeholder="username@paytm"
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                       required
//                     />
//                   </div>
//                 )}

//                 {paymentMethod === 'netbanking' && (
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Select Bank
//                     </label>
//                     <select
//                       name="bank"
//                       value={paymentData.bank}
//                       onChange={handleInputChange}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                       required
//                     >
//                       <option value="">Choose your bank</option>
//                       <option value="sbi">State Bank of India</option>
//                       <option value="hdfc">HDFC Bank</option>
//                       <option value="icici">ICICI Bank</option>
//                       <option value="axis">Axis Bank</option>
//                       <option value="kotak">Kotak Mahindra Bank</option>
//                     </select>
//                   </div>
//                 )}

//                 <div className="mt-6 pt-6 border-t border-gray-200">
//                   <div className="flex items-center mb-4">
//                     <input
//                       id="terms"
//                       type="checkbox"
//                       className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                       required
//                     />
//                     <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
//                       I agree to the{' '}
//                       <a href="#" className="text-blue-600 hover:text-blue-700">
//                         Terms and Conditions
//                       </a>{' '}
//                       and{' '}
//                       <a href="#" className="text-blue-600 hover:text-blue-700">
//                         Privacy Policy
//                       </a>
//                     </label>
//                   </div>

//                   <div className="flex space-x-4">
//                     <button
//                       type="button"
//                       onClick={() => navigate(-1)}
//                       className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-md hover:bg-gray-200 transition-colors font-medium flex items-center justify-center"
//                     >
//                       <ArrowLeft className="h-4 w-4 mr-2" />
//                       Back
//                     </button>
                    
//                     <button
//                       type="submit"
//                       disabled={processing}
//                       className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-400 transition-colors font-medium flex items-center justify-center"
//                     >
//                       {processing ? (
//                         <>
//                           <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                           Processing...
//                         </>
//                       ) : (
//                         <>
//                           <Lock className="h-4 w-4 mr-2" />
//                           Pay LKR{totalWithTax.toLocaleString()}
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </form>
//             </div>
//           </div>

//           {/* Payment Summary */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
//               <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Summary</h3>
              
//               <div className="space-y-3 mb-6">
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Hall Rental</span>
//                   <span className="font-medium">LKR{(bookingData.totalAmount - selectedServicesList.reduce((total: number, service: any) => total + service.price, 0)).toLocaleString()}</span>
//                 </div>
                
//                 {selectedServicesList.map((service: any) => (
//                   <div key={service.id} className="flex justify-between">
//                     <span className="text-gray-600">{service.name}</span>
//                     <span className="font-medium">LKR{service.price.toLocaleString()}</span>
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
//                     <span className="text-green-600">LKR{totalWithTax.toLocaleString()}</span>
//                   </div>
//                 </div>
//               </div>

//               <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
//                 <div className="flex items-center">
//                   <Shield className="h-5 w-5 text-green-600 mr-2" />
//                   <span className="text-sm text-green-800 font-medium">Secure Payment</span>
//                 </div>
//                 <p className="text-xs text-green-700 mt-1">
//                   Your payment information is encrypted and secure
//                 </p>
//               </div>

//               <div className="text-xs text-gray-500 space-y-1">
//                 <p>• Payment is processed securely</p>
//                 <p>• You will receive confirmation via email and SMS</p>
//                 <p>• Refunds processed within 5-7 business days</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Payment;
// $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$Step 002

// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { CreditCard, Shield, Lock, CheckCircle, ArrowLeft, Banknote } from 'lucide-react';
// import axios from 'axios';

// const Payment: React.FC = () => {
//   const navigate = useNavigate();
//   const { user } = useAuth();
//   const [bookingData, setBookingData] = useState<any>(null);
//   const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'slbank'>('card');
//   const [paymentData, setPaymentData] = useState({
//     cardNumber: '',
//     expiryDate: '',
//     cvv: '',
//     nameOnCard: '',
//     upiId: '',
//     bank: '',
//     accountNumber: '',
//     branch: ''
//   });
//   const [processing, setProcessing] = useState(false);
//   const [paymentSuccess, setPaymentSuccess] = useState(false);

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

//   const totalWithTax = Math.round(bookingData.totalAmount * 1.18);

//   const handlePaymentSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setProcessing(true);

//     try {
//       const bookingId = 'BK' + Date.now();
//       const paymentId = 'PAY' + Date.now();

//       // Save booking to backend
//       await axios.post('http://localhost:8085/api/bookings', {
//         bookingId,
//         userId: user.id,
//         hallId: bookingData.hallId,
//         date: bookingData.date,
//         guests: bookingData.guests,
//         totalAmount: bookingData.totalAmount,
//         totalWithTax,
//         services: bookingData.selectedServices,
//         status: 'confirmed'
//       });

//       // Save payment to backend
//       await axios.post('http://localhost:8085/api/payments', {
//         paymentId,
//         bookingId,
//         userId: user.id,
//         method: paymentMethod,
//         amount: totalWithTax,
//         bank: paymentData.bank || null,
//         accountNumber: paymentData.accountNumber || null,
//         branch: paymentData.branch || null,
//         cardNumber: paymentData.cardNumber || null,
//         upiId: paymentData.upiId || null,
//         paymentDate: new Date().toISOString(),
//         status: 'success'
//       });

//       // Store locally
//       const confirmationData = {
//         ...bookingData,
//         bookingId,
//         paymentId,
//         totalWithTax,
//         paymentMethod,
//         paymentDate: new Date().toISOString(),
//         status: 'confirmed'
//       };
//       sessionStorage.setItem('bookingConfirmation', JSON.stringify(confirmationData));

//       setProcessing(false);
//       setPaymentSuccess(true);

//       // Redirect after 2 sec
//       setTimeout(() => {
//         navigate('/booking/confirmation');
//       }, 2000);
//     } catch (err) {
//       console.error('Payment failed:', err);
//       setProcessing(false);
//       alert('Payment failed. Please try again.');
//     }
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setPaymentData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   if (paymentSuccess) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-md">
//           <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
//           <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
//           <p className="text-gray-600 mb-4">Your booking has been confirmed. Redirecting...</p>
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
//         </div>
//       </div>
//     );
//   }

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
//               <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
//                 ✓
//               </div>
//               <span className="ml-2 text-sm font-medium text-green-600">Review & Pay</span>
//             </div>
//             <div className="flex-1 mx-4 h-1 bg-blue-600 rounded"></div>
//             <div className="flex items-center">
//               <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
//                 3
//               </div>
//               <span className="ml-2 text-sm font-medium text-blue-600">Payment</span>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Payment Form */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <div className="flex items-center mb-6">
//                 <Shield className="h-6 w-6 text-green-600 mr-2" />
//                 <h2 className="text-xl font-bold text-gray-900">Secure Payment</h2>
//                 <Lock className="h-4 w-4 text-gray-400 ml-2" />
//               </div>

//               {/* Payment Methods */}
//               <div className="mb-6">
//                 <h3 className="text-lg font-medium text-gray-900 mb-4">Choose Payment Method</h3>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   <button
//                     type="button"
//                     onClick={() => setPaymentMethod('card')}
//                     className={`p-4 border rounded-lg text-center transition-all ${
//                       paymentMethod === 'card'
//                         ? 'border-blue-500 bg-blue-50 text-blue-700'
//                         : 'border-gray-200 hover:border-gray-300'
//                     }`}
//                   >
//                     <CreditCard className="h-6 w-6 mx-auto mb-2" />
//                     <span className="font-medium">Credit/Debit Card</span>
//                   </button>
                  
//                   <button
//                     type="button"
//                     onClick={() => setPaymentMethod('upi')}
//                     className={`p-4 border rounded-lg text-center transition-all ${
//                       paymentMethod === 'upi'
//                         ? 'border-blue-500 bg-blue-50 text-blue-700'
//                         : 'border-gray-200 hover:border-gray-300'
//                     }`}
//                   >
//                     <div className="h-6 w-6 mx-auto mb-2 bg-orange-500 rounded text-white text-xs flex items-center justify-center">
//                       UPI
//                     </div>
//                     <span className="font-medium">UPI Payment</span>
//                   </button>
                  
//                   <button
//                     type="button"
//                     onClick={() => setPaymentMethod('slbank')}
//                     className={`p-4 border rounded-lg text-center transition-all ${
//                       paymentMethod === 'slbank'
//                         ? 'border-blue-500 bg-blue-50 text-blue-700'
//                         : 'border-gray-200 hover:border-gray-300'
//                     }`}
//                   >
//                     <Banknote className="h-6 w-6 mx-auto mb-2 text-blue-600" />
//                     <span className="font-medium">Sri Lanka Banks</span>
//                   </button>
//                 </div>
//               </div>

//               <form onSubmit={handlePaymentSubmit}>
//                 {paymentMethod === 'card' && (
//                   <div className="space-y-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">
//                         Card Number
//                       </label>
//                       <input
//                         type="text"
//                         name="cardNumber"
//                         value={paymentData.cardNumber}
//                         onChange={handleInputChange}
//                         placeholder="1234 5678 9012 3456"
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         required
//                       />
//                     </div>
//                     <div className="grid grid-cols-2 gap-4">
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Expiry Date
//                         </label>
//                         <input
//                           type="text"
//                           name="expiryDate"
//                           value={paymentData.expiryDate}
//                           onChange={handleInputChange}
//                           placeholder="MM/YY"
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                           required
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           CVV
//                         </label>
//                         <input
//                           type="text"
//                           name="cvv"
//                           value={paymentData.cvv}
//                           onChange={handleInputChange}
//                           placeholder="123"
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                           required
//                         />
//                       </div>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">
//                         Name on Card
//                       </label>
//                       <input
//                         type="text"
//                         name="nameOnCard"
//                         value={paymentData.nameOnCard}
//                         onChange={handleInputChange}
//                         placeholder="John Doe"
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         required
//                       />
//                     </div>
//                   </div>
//                 )}

//                 {paymentMethod === 'upi' && (
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       UPI ID
//                     </label>
//                     <input
//                       type="text"
//                       name="upiId"
//                       value={paymentData.upiId}
//                       onChange={handleInputChange}
//                       placeholder="username@pay"
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                       required
//                     />
//                   </div>
//                 )}

//                 {paymentMethod === 'slbank' && (
//                   <div className="space-y-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">
//                         Select Bank
//                       </label>
//                       <select
//                         name="bank"
//                         value={paymentData.bank}
//                         onChange={handleInputChange}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         required
//                       >
//                         <option value="">-- Select Sri Lanka Bank --</option>
//                         <option value="boc">Bank of Ceylon</option>
//                         <option value="peoples">People’s Bank</option>
//                         <option value="combank">Commercial Bank of Ceylon</option>
//                         <option value="hnb">Hatton National Bank (HNB)</option>
//                         <option value="sampath">Sampath Bank</option>
//                         <option value="ntb">Nations Trust Bank</option>
//                         <option value="seylan">Seylan Bank</option>
//                         <option value="union">Union Bank of Colombo</option>
//                       </select>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">
//                         Account Number
//                       </label>
//                       <input
//                         type="text"
//                         name="accountNumber"
//                         value={paymentData.accountNumber}
//                         onChange={handleInputChange}
//                         placeholder="Enter account number"
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         required
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">
//                         Branch
//                       </label>
//                       <input
//                         type="text"
//                         name="branch"
//                         value={paymentData.branch}
//                         onChange={handleInputChange}
//                         placeholder="Enter branch"
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         required
//                       />
//                     </div>
//                   </div>
//                 )}

//                 <div className="mt-6 pt-6 border-t border-gray-200">
//                   <div className="flex items-center mb-4">
//                     <input
//                       id="terms"
//                       type="checkbox"
//                       className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                       required
//                     />
//                     <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
//                       I agree to the{' '}
//                       <a href="#" className="text-blue-600 hover:text-blue-700">
//                         Terms and Conditions
//                       </a>{' '}
//                       and{' '}
//                       <a href="#" className="text-blue-600 hover:text-blue-700">
//                         Privacy Policy
//                       </a>
//                     </label>
//                   </div>

//                   <div className="flex space-x-4">
//                     <button
//                       type="button"
//                       onClick={() => navigate(-1)}
//                       className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-md hover:bg-gray-200 transition-colors font-medium flex items-center justify-center"
//                     >
//                       <ArrowLeft className="h-4 w-4 mr-2" />
//                       Back
//                     </button>
                    
//                     <button
//                       type="submit"
//                       disabled={processing}
//                       className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-400 transition-colors font-medium flex items-center justify-center"
//                     >
//                       {processing ? (
//                         <>
//                           <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                           Processing...
//                         </>
//                       ) : (
//                         <>
//                           <Lock className="h-4 w-4 mr-2" />
//                           Pay LKR{totalWithTax.toLocaleString()}
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </form>
//             </div>
//           </div>

//           {/* Payment Summary */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
//               <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Summary</h3>
              
//               <div className="space-y-3 mb-6">
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Hall Rental</span>
//                   <span className="font-medium">
//                     LKR{bookingData.totalAmount.toLocaleString()}
//                   </span>
//                 </div>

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
//                     <span className="text-green-600">LKR{totalWithTax.toLocaleString()}</span>
//                   </div>
//                 </div>
//               </div>

//               <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
//                 <div className="flex items-center">
//                   <Shield className="h-5 w-5 text-green-600 mr-2" />
//                   <span className="text-sm text-green-800 font-medium">Secure Payment</span>
//                 </div>
//                 <p className="text-xs text-green-700 mt-1">
//                   Your payment information is encrypted and secure
//                 </p>
//               </div>

//               <div className="text-xs text-gray-500 space-y-1">
//                 <p>• Payment is processed securely</p>
//                 <p>• You will receive confirmation via email and SMS</p>
//                 <p>• Refunds processed within 5-7 business days</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Payment;


// %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { CreditCard, Shield, Lock, CheckCircle, ArrowLeft, Banknote } from 'lucide-react';
import axios from 'axios';

type CashOption = 'ALREADY_PAID' | 'NOT_PAID' | 'CONTACT_FOR_PAY';

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [bookingData, setBookingData] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'slbank' | 'cash'>('card');
  const [paymentData, setPaymentData] = useState({
    nameOnAccount: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
    bank: '',
    accountNumber: '',
    branch: '',
    cashOption: 'NOT_PAID' as CashOption
  });
  const [processing, setProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentFail,setPaymentFail] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!user) navigate('/login');

    const data = sessionStorage.getItem('bookingData');
    if (!data) navigate('/halls');

    if (data) setBookingData(JSON.parse(data));
  }, [user, navigate]);

  if (!bookingData || !user) return null;

  const totalWithTax = Math.round(bookingData.totalAmount * 1.18);

  const paymentMethodMap: Record<string, string> = {
    card: 'CARD',
    slbank: 'BANK_TRANSFER',
    cash: 'CASH'
  };

  const cashStatusMap: Record<CashOption, 'PAID' | 'PENDING'> = {
    ALREADY_PAID: 'PAID',
    NOT_PAID: 'PENDING',
    CONTACT_FOR_PAY: 'PENDING'
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPaymentData(prev => ({ ...prev, [name]: value }));
    setErrorMessage(null); // reset error on typing
  };

  const validateFields = () => {
    if (paymentMethod === 'card') {
      const { cardNumber, expiryDate, cvv, nameOnCard } = paymentData;
      if (!cardNumber || !expiryDate || !cvv || !nameOnCard) return false;
      if (!/^\d+$/.test(cardNumber) || !/^\d+$/.test(cvv)) return false;
    }
    if (paymentMethod === 'slbank') {
      const { nameOnAccount, accountNumber, bank, branch } = paymentData;
      if (!nameOnAccount || !accountNumber || !bank || !branch) return false;
      if (!/^\d+$/.test(accountNumber)) return false;
    }
    return true;
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!validateFields()) {
      setPaymentFail(true);
      setTimeout(() => navigate('/summary'), 2000);
      
      return;
    }

    setProcessing(true);

    try {
      const paymentDto = {
        bookingId: bookingData.bookingId,
        userId: user.id,
        paymentMethod: paymentMethodMap[paymentMethod],
        paymentDate: new Date().toISOString(),
        amount: totalWithTax,
        paymentStatus:
          paymentMethod === 'cash'
            ? cashStatusMap[paymentData.cashOption]
            : 'PENDING'
      };

      const response = await axios.post('http://localhost:8085/api/payments', paymentDto);

      if (response.data.success) {
        setPaymentSuccess(true);
        setTimeout(() => navigate('/booking/confirmation'), 2000);
      } else {
        // setErrorMessage('❌ Payment Fail: Transaction declined.');
        setPaymentFail(true);
        setTimeout(() => navigate('/booking/confirmation'), 2000);
      }
    } catch (err: any) {
      console.error(err);
      // setErrorMessage(`❌ Payment Fail: ${err.response?.data?.message || 'Server error'}`);
      setPaymentFail(true);
      setTimeout(() => navigate('/booking/confirmation'), 2000);
    } finally {
      setProcessing(false);
    }
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-md">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
          <p className="text-gray-600 mb-4">Redirecting to confirmation...</p>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        </div>
      </div>
    );
  }
if (paymentFail) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-md">
        {/* Red X icon */}
        <div className="h-16 w-16 rounded-full bg-red-500 flex items-center justify-center mx-auto mb-4">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8 text-white"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
</div>


        <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Failed!</h2>
        <p className="text-red-600 mb-4">{paymentFail}</p>
                  <p className="text-gray-600 mb-4">Somthing went wrong with your payment.Please try again</p>

        <button
          onClick={() => setErrorMessage(null)}
          className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {errorMessage && (
          <div className="mb-4 p-2 text-center bg-red-100 text-red-700 rounded">{errorMessage}</div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center mb-6">
                <Shield className="h-6 w-6 text-green-600 mr-2" />
                <h2 className="text-xl font-bold text-gray-900">Secure Payment</h2>
                <Lock className="h-4 w-4 text-gray-400 ml-2" />
              </div>

              {/* Payment Methods */}
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Choose Payment Method</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button type="button" onClick={() => setPaymentMethod('card')} className={`p-4 border rounded-lg text-center transition-all ${paymentMethod === 'card' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 hover:border-gray-300'}`}>
                    <CreditCard className="h-6 w-6 mx-auto mb-2" />
                    <span className="font-medium">Credit/Debit Card</span>
                  </button>
                  <button type="button" onClick={() => setPaymentMethod('slbank')} className={`p-4 border rounded-lg text-center transition-all ${paymentMethod === 'slbank' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 hover:border-gray-300'}`}>
                    <Banknote className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                    <span className="font-medium">Sri Lanka Banks</span>
                  </button>
                  <button type="button" onClick={() => setPaymentMethod('cash')} className={`p-4 border rounded-lg text-center transition-all ${paymentMethod === 'cash' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 hover:border-gray-300'}`}>
                    <span className="h-6 w-6 mx-auto mb-2 text-green-600 font-bold flex items-center justify-center">C</span>
                    <span className="font-medium">Cash</span>
                  </button>
                </div>
              </div>

              <form onSubmit={handlePaymentSubmit}>
                {/* Card Payment Fields */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <input type="text" name="cardNumber" value={paymentData.cardNumber} onChange={handleInputChange} placeholder="Card Number" className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" name="expiryDate" value={paymentData.expiryDate} onChange={handleInputChange} placeholder="MM/YY" className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                      <input type="text" name="cvv" value={paymentData.cvv} onChange={handleInputChange} placeholder="CVV" className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                    </div>
                    <input type="text" name="nameOnCard" value={paymentData.nameOnCard} onChange={handleInputChange} placeholder="Name on Card" className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                  </div>
                )}

                {/* Bank Transfer Fields */}
                {paymentMethod === 'slbank' && (
                  <div className="space-y-4">
                    <select name="bank" value={paymentData.bank} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required>
                      <option value="">-- Select Bank --</option>
                      <option value="boc">Bank of Ceylon</option>
                      <option value="peoples">People’s Bank</option>
                      <option value="combank">Commercial Bank</option>
                      <option value="hnb">Hatton National Bank</option>
                      <option value="sampath">Sampath Bank</option>
                      <option value="ntb">Nations Trust Bank</option>
                      <option value="seylan">Seylan Bank</option>
                      <option value="union">Union Bank</option>
                    </select>
                    <input type="text" name="nameOnAccount" value={paymentData.nameOnAccount} onChange={handleInputChange} placeholder="Account Holder Name" className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                    <input type="text" name="accountNumber" value={paymentData.accountNumber} onChange={handleInputChange} placeholder="Account Number" className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                    <input type="text" name="branch" value={paymentData.branch} onChange={handleInputChange} placeholder="Branch" className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                  </div>
                )}

                {/* Cash Option */}
                {paymentMethod === 'cash' && (
                  <div className="space-y-4">
                    <select name="cashOption" value={paymentData.cashOption} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md">
                      <option value="ALREADY_PAID">Already Paid</option>
                      <option value="NOT_PAID">Not Paid</option>
                      <option value="CONTACT_FOR_PAY">Contact for Pay</option>
                    </select>
                  </div>
                )}

                <div className="mt-6 flex space-x-4">
                  <button type="button" onClick={() => navigate(-1)} className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-md">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back
                  </button>
                  <button type="submit" disabled={processing} className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700">
                    {processing ? 'Processing...' : `Pay LKR${totalWithTax.toLocaleString()}`}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
