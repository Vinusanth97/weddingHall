// import React, { useState } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import { mockHalls, mockReviews } from '../data/mockData';
// import StarRating from '../components/UI/StarRating';
// import Modal from '../components/UI/Modal';
// import { 
//   MapPin, Users, DollarSign, Calendar, Wifi, Car, 
//   Music, Utensils, Camera, ChevronLeft, ChevronRight,
//   Star, MessageCircle, Phone, Mail 
// } from 'lucide-react';

// const HallDetails: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [showImageModal, setShowImageModal] = useState(false);
//   const [showReviewModal, setShowReviewModal] = useState(false);
//   const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

//   const hall = mockHalls.find(h => h.id === id);
//   const hallReviews = mockReviews.filter(r => r.hall_id === id);

//   if (!hall) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-gray-900 mb-2">Hall not found</h2>
//           <Link to="/halls" className="text-blue-600 hover:text-blue-700">
//             Back to halls
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const nextImage = () => {
//     setCurrentImageIndex((prev) => (prev + 1) % hall.images.length);
//   };

//   const prevImage = () => {
//     setCurrentImageIndex((prev) => (prev - 1 + hall.images.length) % hall.images.length);
//   };

//   const handleReviewSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // In a real app, this would send the review to the backend
//     console.log('Review submitted:', newReview);
//     setNewReview({ rating: 5, comment: '' });
//     setShowReviewModal(false);
//   };

//   const amenityIcons: { [key: string]: React.ReactNode } = {
//     'Air Conditioning': <span className="text-blue-500">❄️</span>,
//     'Sound System': <Music className="h-4 w-4 text-green-500" />,
//     'WiFi': <Wifi className="h-4 w-4 text-blue-500" />,
//     'Parking': <Car className="h-4 w-4 text-gray-600" />,
//     'Catering Kitchen': <Utensils className="h-4 w-4 text-orange-500" />,
//     'Photography': <Camera className="h-4 w-4 text-purple-500" />
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Image Gallery */}
//       <div className="relative h-96 bg-gray-900">
//         <img
//           src={hall.images[currentImageIndex]}
//           alt={hall.name}
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        
//         {/* Navigation buttons */}
//         {hall.images.length > 1 && (
//           <>
//             <button
//               onClick={prevImage}
//               className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
//             >
//               <ChevronLeft className="h-6 w-6 text-gray-800" />
//             </button>
//             <button
//               onClick={nextImage}
//               className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
//             >
//               <ChevronRight className="h-6 w-6 text-gray-800" />
//             </button>
//           </>
//         )}

//         {/* Image indicators */}
//         <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
//           {hall.images.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentImageIndex(index)}
//               className={`w-3 h-3 rounded-full transition-all ${
//                 index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
//               }`}
//             />
//           ))}
//         </div>

//         {/* View All Photos Button */}
//         <button
//           onClick={() => setShowImageModal(true)}
//           className="absolute bottom-4 right-4 bg-white text-gray-900 px-4 py-2 rounded-md hover:bg-gray-100 transition-colors"
//         >
//           View All Photos ({hall.images.length})
//         </button>
//       </div>

//       {/* Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Main Content */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
//               <div className="flex items-start justify-between mb-4">
//                 <div>
//                   <h1 className="text-3xl font-bold text-gray-900 mb-2">{hall.name}</h1>
//                   <div className="flex items-center text-gray-600 mb-2">
//                     <MapPin className="h-5 w-5 mr-2" />
//                     <span>{hall.location}</span>
//                   </div>
//                   <div className="flex items-center space-x-4">
//                     <div className="flex items-center">
//                       <StarRating rating={hall.rating} size={20} />
//                       <span className="ml-2 text-lg font-medium">{hall.rating}</span>
//                       <span className="ml-1 text-gray-500">({hall.totalReviews} reviews)</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//                 <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                   <Users className="h-8 w-8 text-blue-600 mr-3" />
//                   <div>
//                     <p className="text-sm text-gray-600">Capacity</p>
//                     <p className="text-lg font-semibold">{hall.capacity} guests</p>
//                   </div>
//                 </div>
//                 <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                   <DollarSign className="h-8 w-8 text-green-600 mr-3" />
//                   <div>
//                     <p className="text-sm text-gray-600">Price per day</p>
//                     <p className="text-lg font-semibold">LKR{hall.price_per_day.toLocaleString()}</p>
//                   </div>
//                 </div>
//                 <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                   <Star className="h-8 w-8 text-yellow-500 mr-3" />
//                   <div>
//                     <p className="text-sm text-gray-600">Rating</p>
//                     <p className="text-lg font-semibold">{hall.rating}/5</p>
//                   </div>
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <h2 className="text-xl font-bold text-gray-900 mb-3">Description</h2>
//                 <p className="text-gray-600 leading-relaxed">{hall.description}</p>
//               </div>

//               <div className="mb-6">
//                 <h2 className="text-xl font-bold text-gray-900 mb-3">Amenities</h2>
//                 <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//                   {hall.amenities.map((amenity, index) => (
//                     <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
//                       {amenityIcons[amenity] || <span className="text-gray-500">✓</span>}
//                       <span className="ml-2 text-sm text-gray-700">{amenity}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Reviews Section */}
//             <div className="bg-white rounded-xl shadow-lg p-6">
//               <div className="flex items-center justify-between mb-6">
//                 <h2 className="text-xl font-bold text-gray-900">Reviews ({hallReviews.length})</h2>
//                 <button
//                   onClick={() => setShowReviewModal(true)}
//                   className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
//                 >
//                   Write a Review
//                 </button>
//               </div>

//               <div className="space-y-4">
//                 {hallReviews.map((review) => (
//                   <div key={review.id} className="border-b border-gray-200 pb-4 last:border-b-0">
//                     <div className="flex items-start justify-between mb-2">
//                       <div>
//                         <h4 className="font-medium text-gray-900">{review.username}</h4>
//                         <div className="flex items-center mt-1">
//                           <StarRating rating={review.rating} size={16} />
//                           <span className="ml-2 text-sm text-gray-500">
//                             {new Date(review.review_date).toLocaleDateString()}
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                     <p className="text-gray-600">{review.comment}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
//               <div className="text-center mb-6">
//                 <div className="text-3xl font-bold text-green-600 mb-2">
//                   LKR{hall.price_per_day.toLocaleString()}
//                 </div>
//                 <p className="text-gray-600">per day</p>
//               </div>

//               <Link
//                 to={`/booking?hall=${hall.id}`}
//                 className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium text-center block mb-4"
//               >
//                 <Calendar className="h-5 w-5 inline mr-2" />
//                 Book Now
//               </Link>

//               <div className="space-y-3 text-sm text-gray-600">
//                 <div className="flex items-center">
//                   <Phone className="h-4 w-4 mr-2" />
//                   <span>+94 754465695</span>
//                 </div>
//                 <div className="flex items-center">
//                   <Mail className="h-4 w-4 mr-2" />
//                   <span>info@hallbooker.com</span>
//                 </div>
//                 <div className="flex items-center">
//                   <MessageCircle className="h-4 w-4 mr-2" />
//                   <span>Get instant quotes</span>
//                 </div>
//               </div>

//               <div className="mt-6 pt-6 border-t border-gray-200">
//                 <h3 className="font-medium text-gray-900 mb-3">Quick Facts</h3>
//                 <div className="space-y-2 text-sm text-gray-600">
//                   <div className="flex justify-between">
//                     <span>Maximum capacity:</span>
//                     <span className="font-medium">{hall.capacity} guests</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>Parking available:</span>
//                     <span className="font-medium">Yes</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>Catering allowed:</span>
//                     <span className="font-medium">Yes</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>Decoration allowed:</span>
//                     <span className="font-medium">Yes</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Image Gallery Modal */}
//       <Modal
//         isOpen={showImageModal}
//         onClose={() => setShowImageModal(false)}
//         title="Photo Gallery"
//         size="xl"
//       >
//         <div className="grid grid-cols-2 gap-4">
//           {hall.images.map((image, index) => (
//             <img
//               key={index}
//               src={image}
//               alt={`${hall.name} - ${index + 1}`}
//               className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
//               onClick={() => {
//                 setCurrentImageIndex(index);
//                 setShowImageModal(false);
//               }}
//             />
//           ))}
//         </div>
//       </Modal>

//       {/* Review Modal */}
//       <Modal
//         isOpen={showReviewModal}
//         onClose={() => setShowReviewModal(false)}
//         title="Write a Review"
//         size="md"
//       >
//         <form onSubmit={handleReviewSubmit}>
//           <div className="mb-4">
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Rating
//             </label>
//             <StarRating
//               rating={newReview.rating}
//               size={24}
//               interactive={true}
//               onRatingChange={(rating) => setNewReview({ ...newReview, rating })}
//             />
//           </div>

//           <div className="mb-6">
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Your Review
//             </label>
//             <textarea
//               value={newReview.comment}
//               onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
//               rows={4}
//               className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               placeholder="Share your experience with this hall..."
//               required
//             />
//           </div>

//           <div className="flex space-x-3">
//             <button
//               type="button"
//               onClick={() => setShowReviewModal(false)}
//               className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
//             >
//               Submit Review
//             </button>
//           </div>
//         </form>
//       </Modal>
//     </div>
//   );
// };

// export default HallDetails;
// Step 0002
// import React, { useState, useEffect } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import StarRating from '../components/UI/StarRating';
// import Modal from '../components/UI/Modal';
// import { MapPin, Users, ChevronLeft, ChevronRight, Star } from 'lucide-react';

// interface Hall {
//   id: number;
//   name: string;
//   description: string;
//   location: string;
//   capacity: number;
//   pricePerDay: number;       // match API
//   rating: number;
//   totalReviews: number;
//   images: string[];
// }

// interface Review {
//   id: number;
//   username: string;
//   rating: number;
//   comment: string;
//   reviewDate: string;
// }

// const HallDetails: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const [hall, setHall] = useState<Hall | null>(null);
//   const [hallReviews, setHallReviews] = useState<Review[]>([]);
//   const [averageRating, setAverageRating] = useState<number>(0);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [showImageModal, setShowImageModal] = useState(false);
//   const [showReviewModal, setShowReviewModal] = useState(false);
//   const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (!id) return;

//     const fetchData = async () => {
//       try {
//         setLoading(true);

//         // Fetch hall details
//         const hallRes = await fetch(`http://localhost:8085/api/halls/${id}`);
//         const hallData = await hallRes.json();
//         console.log('Hall Data:', hallData);

//         setHall({
//           id: hallData.id ?? 0,
//           name: hallData.name ?? 'Unnamed Hall',
//           description: hallData.description ?? '',
//           location: hallData.location ?? 'Unknown',
//           capacity: Number(hallData.capacity) || 0,
//   pricePerDay: Number(hallData.pricePerDay) || 0,      // use correct property
//           rating: Number(hallData.rating) || 0,
//           totalReviews: Number(hallData.totalReviews) || 0,
//           images: Array.isArray(hallData.images) ? hallData.images : [],
//         });

//         // Fetch reviews
//         const reviewRes = await fetch(`http://localhost:8085/api/reviews/hall/${id}`);
//         const reviewData = await reviewRes.json();
//         setHallReviews(Array.isArray(reviewData.data) ? reviewData.data : []);

//         // Fetch average rating
//         const avgRes = await fetch(`http://localhost:8085/api/reviews/hall/${id}/average-rating`);
//         const avgData = await avgRes.json();
//         setAverageRating(typeof avgData.data === 'number' ? avgData.data : 0);
//       } catch (error) {
//         console.error('Error fetching hall details:', error);
//         setHall(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [id]);

//   const nextImage = () => {
//     if (!hall || hall.images.length === 0) return;
//     setCurrentImageIndex((prev) => (prev + 1) % hall.images.length);
//   };

//   const prevImage = () => {
//     if (!hall || hall.images.length === 0) return;
//     setCurrentImageIndex((prev) => (prev - 1 + hall.images.length) % hall.images.length);
//   };

//   const handleReviewSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log('Submit review:', newReview);
//     setNewReview({ rating: 5, comment: '' });
//     setShowReviewModal(false);
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-gray-600">
//         Loading...
//       </div>
//     );
//   }

//   if (!hall) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-gray-900 mb-2">Hall not found</h2>
//           <Link to="/halls" className="text-blue-600 hover:text-blue-700">
//             Back to halls
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Image Gallery */}
//       <div className="relative h-96 bg-gray-900">
//         {hall.images.length > 0 && (
//           <img
//                   src={hall.images ? `${hall.images}` : '/images/default-hall.jpg'}
//                   alt={hall.name}
//                   className="w-full h-48 object-cover"
//                 />
//         )}
//         <div className="absolute inset-0 bg-black bg-opacity-20"></div>

//         {/* Navigation */}
//         {hall.images.length > 1 && (
//           <>
//             <button
//               onClick={prevImage}
//               className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
//             >
//               <ChevronLeft className="h-6 w-6 text-gray-800" />
//             </button>
//             <button
//               onClick={nextImage}
//               className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
//             >
//               <ChevronRight className="h-6 w-6 text-gray-800" />
//             </button>
//           </>
//         )}

//         {/* Image Indicators */}
//         <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
//           {hall.images.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentImageIndex(index)}
//               className={`w-3 h-3 rounded-full transition-all ${
//                 index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
//               }`}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
//         <div className="lg:col-span-2 space-y-6">
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">{hall.name}</h1>
//             <div className="flex items-center text-gray-600 mb-2">
//               <MapPin className="h-5 w-5 mr-2" /> <span>{hall.location}</span>
//             </div>
//             <div className="flex items-center space-x-2 mb-4">
//               <StarRating rating={averageRating} size={20} />
//               <span className="ml-2 text-lg font-medium">{averageRating.toFixed(1)}</span>
//               <span className="ml-1 text-gray-500">({hallReviews.length} reviews)</span>
//             </div>
//             <p className="text-gray-600 leading-relaxed">{hall.description}</p>

//             <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
//               <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                 <Users className="h-8 w-8 text-blue-600 mr-3" />
//                 <div>
//                   <p className="text-sm text-gray-600">Capacity</p>
//                   <p className="text-lg font-semibold">{hall.capacity} guests</p>
//                 </div>
//               </div>
//               <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                 <div>
//                   <p className="text-sm text-gray-600">Price per day</p>
//                   <p className="text-lg font-semibold">
//                     LKR{hall.pricePerDay.toLocaleString()}/day
//                   </p>
//                 </div>
//               </div>
//               <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                 <Star className="h-8 w-8 text-yellow-500 mr-3" />
//                 <div>
//                   <p className="text-sm text-gray-600">Rating</p>
//                   <p className="text-lg font-semibold">{averageRating.toFixed(1)}/5</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Reviews */}
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-2xl font-semibold text-gray-900">Reviews</h2>
//               <button
//                 onClick={() => setShowReviewModal(true)}
//                 className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
//               >
//                 Add Review
//               </button>
//             </div>

//             {hallReviews.length === 0 ? (
//               <p className="text-gray-600">No reviews yet.</p>
//             ) : (
//               hallReviews.map((review) => (
//                 <div key={review.id} className="border-b border-gray-200 py-4">
//                   <div className="flex items-center mb-1">
//                     <StarRating rating={review.rating} size={16} />
//                     <span className="ml-2 text-gray-700 font-medium">{review.username}</span>
//                   </div>
//                   <p className="text-gray-600">{review.comment}</p>
//                   <p className="text-gray-400 text-sm">{new Date(review.reviewDate).toLocaleDateString()}</p>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         {/* Booking / Sidebar */}
//         <div className="space-y-6">
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Book This Hall</h2>
//             <Link
//               to={`/booking?hall=${hall.id}`}
//               className="w-full block text-center bg-blue-600 text-white px-4 py-3 rounded-md hover:bg-blue-700 transition-colors"
//             >
//               Book Now
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HallDetails;
// Step 0003$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$


// src/pages/HallDetails.tsx

// STEP 0002 $$$$$$$$$$$$$$$$$$$
// import React, { useState, useEffect } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import StarRating from '../components/UI/StarRating';
// import Modal from '../components/UI/Modal';
// import { MapPin, Users, ChevronLeft, ChevronRight, Star } from 'lucide-react';
// import { useAuth } from '../contexts/AuthContext'; // make sure this is imported


// interface Hall {
//   id: number;
//   name: string;
//   description: string;
//   location: string;
//   capacity: number;
//   pricePerDay: number; // match API
//   rating: number;
//   totalReviews: number;
//   images: string[];
// }

// interface Review {
//   id: number;
//   username: string;
//   rating: number;
//   comment: string;
//   reviewDate: string;
// }

// const HallDetails: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const [hall, setHall] = useState<Hall | null>(null);
//   const [hallReviews, setHallReviews] = useState<Review[]>([]);
//   const [averageRating, setAverageRating] = useState<number>(0);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [showImageModal, setShowImageModal] = useState(false);
//   const [showReviewModal, setShowReviewModal] = useState(false);
//   const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
//   const [loading, setLoading] = useState(false);
//   const { user } = useAuth(); // get logged-in user


//   useEffect(() => {
//     if (!id) return;

//     const fetchData = async () => {
//       try {
//         setLoading(true);

//         // Fetch hall details
//         const hallRes = await fetch(`http://localhost:8085/api/halls/${id}`);
//         const hallData = await hallRes.json();
//         console.log('Hall Data:', hallData);

//         // Normalize images -> always an array
//         let imageArray: string[] = [];
//         if (Array.isArray(hallData.images)) {
//           imageArray = hallData.images;
//         } else if (typeof hallData.images === 'string' && hallData.images.trim() !== '') {
//           imageArray = [hallData.images];
//         }

//         setHall({
//           id: hallData.id ?? 0,
//           name: hallData.name ?? 'Unnamed Hall',
//           description: hallData.description ?? '',
//           location: hallData.location ?? 'Unknown',
//           capacity: Number(hallData.capacity) || 0,
//           pricePerDay: Number(hallData.pricePerDay) || 0,
//           rating: Number(hallData.rating) || 0,
//           totalReviews: Number(hallData.totalReviews) || 0,
//           images: imageArray,
//         });

//         // Fetch reviews
//         const reviewRes = await fetch(`http://localhost:8085/api/reviews/hall/${id}`);
//         const reviewData = await reviewRes.json();
//         setHallReviews(Array.isArray(reviewData.data) ? reviewData.data : []);

//         // Fetch average rating
//         const avgRes = await fetch(`http://localhost:8085/api/reviews/hall/${id}/average-rating`);
//         const avgData = await avgRes.json();
//         setAverageRating(typeof avgData.data === 'number' ? avgData.data : 0);
//       } catch (error) {
//         console.error('Error fetching hall details:', error);
//         setHall(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [id]);
  

//   const nextImage = () => {
//     if (!hall || hall.images.length === 0) return;
//     setCurrentImageIndex((prev) => (prev + 1) % hall.images.length);
//   };

//   const prevImage = () => {
//     if (!hall || hall.images.length === 0) return;
//     setCurrentImageIndex((prev) => (prev - 1 + hall.images.length) % hall.images.length);
//   };

//   const handleReviewSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log('Submit review:', newReview);
//     setNewReview({ rating: 5, comment: '' });
//     setShowReviewModal(false);
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-gray-600">
//         Loading...
//       </div>
//     );
//   }

//   if (!hall) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-gray-900 mb-2">Hall not found</h2>
//           <Link to="/halls" className="text-blue-600 hover:text-blue-700">
//             Back to halls
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   // ✅ Ensure we always have at least one image (fallback to default)
//   const displayImages =
//     hall.images.length > 0
//       ? hall.images
//       : ['/images/default-hall.jpg'];

//   // ✅ Build correct image src (handle http vs local file)
//   const getImageSrc = (img: string) => {
//     if (img.startsWith('http')) {
//       return img;
//     }
//     return `http://localhost:8085/images/${img}`;
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Image Gallery */}
//       <div className="relative h-96 bg-gray-900">
//         <img
//           src={getImageSrc(displayImages[currentImageIndex])}
//           alt={hall.name}
//           className="w-full h-96 object-cover"
//         />
//         <div className="absolute inset-0 bg-black bg-opacity-20"></div>

//         {/* Navigation */}
//         {displayImages.length > 1 && (
//           <>
//             <button
//               onClick={prevImage}
//               className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
//             >
//               <ChevronLeft className="h-6 w-6 text-gray-800" />
//             </button>
//             <button
//               onClick={nextImage}
//               className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
//             >
//               <ChevronRight className="h-6 w-6 text-gray-800" />
//             </button>
//           </>
//         )}

//         {/* Image Indicators */}
//         <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
//           {displayImages.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentImageIndex(index)}
//               className={`w-3 h-3 rounded-full transition-all ${
//                 index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
//               }`}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
//         <div className="lg:col-span-2 space-y-6">
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">{hall.name}</h1>
//             <div className="flex items-center text-gray-600 mb-2">
//               <MapPin className="h-5 w-5 mr-2" /> <span>{hall.location}</span>
//             </div>
//             <div className="flex items-center space-x-2 mb-4">
//               <StarRating rating={averageRating} size={20} />
//               <span className="ml-2 text-lg font-medium">{averageRating.toFixed(1)}</span>
//               <span className="ml-1 text-gray-500">({hallReviews.length} reviews)</span>
//             </div>
//             <p className="text-gray-600 leading-relaxed">{hall.description}</p>

//             <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
//               <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                 <Users className="h-8 w-8 text-blue-600 mr-3" />
//                 <div>
//                   <p className="text-sm text-gray-600">Capacity</p>
//                   <p className="text-lg font-semibold">{hall.capacity} guests</p>
//                 </div>
//               </div>
//               <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                 <div>
//                   <p className="text-sm text-gray-600">Price per day</p>
//                   <p className="text-lg font-semibold">
//                     LKR {hall.pricePerDay.toLocaleString()}/day
//                   </p>
//                 </div>
//               </div>
//               <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                 <Star className="h-8 w-8 text-yellow-500 mr-3" />
//                 <div>
//                   <p className="text-sm text-gray-600">Rating</p>
//                   <p className="text-lg font-semibold">{averageRating.toFixed(1)}/5</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Reviews */}
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-2xl font-semibold text-gray-900">Reviews</h2>
//               <button
//                 onClick={() => setShowReviewModal(true)}
//                 className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
//               >
//                 Add Review
//               </button>
//             </div>

//             {hallReviews.length === 0 ? (
//               <p className="text-gray-600">No reviews yet.</p>
//             ) : (
//               hallReviews.map((review) => (
//                 <div key={review.id} className="border-b border-gray-200 py-4">
//                   <div className="flex items-center mb-1">
//                     <StarRating rating={review.rating} size={16} />
//                     <span className="ml-2 text-gray-700 font-medium">{review.username}</span>
//                   </div>
//                   <p className="text-gray-600">{review.comment}</p>
//                   <p className="text-gray-400 text-sm">
//                     {new Date(review.reviewDate).toLocaleDateString()}
//                   </p>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         {/* Booking / Sidebar */}
//         <div className="space-y-6">
//           <div className="bg-white rounded-xl shadow-lg p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Book This Hall</h2>
//             <Link
//               to={`/booking?hall=${hall.id}`}
//               className="w-full block text-center bg-blue-600 text-white px-4 py-3 rounded-md hover:bg-blue-700 transition-colors"
//             >
//               Book Now
//             </Link>
//           </div>
//         </div>
//       </div>
//       {showReviewModal && user && (
//         <Modal
//           isOpen={showReviewModal}
//           title="Add Review"
//           onClose={() => setShowReviewModal(false)}
//         >
//           <form
//             onSubmit={async (e) => {
//               e.preventDefault();
//               try {
//                 const payload = {
//                   userId: user.id,   // use logged-in user's ID
//                   hallId: hall?.id,
//                   rating: newReview.rating,
//                   comment: newReview.comment,
//                   reviewDate: new Date().toISOString(),
//                 };

//                 const res = await fetch(`http://localhost:8085/api/reviews`, {
//                   method: "POST",
//                   headers: { "Content-Type": "application/json" },
//                   body: JSON.stringify(payload),
//                 });

//                 if (!res.ok) throw new Error("Failed to add review");

//                 const data = await res.json();
//                 console.log("Review added:", data);

//                 // Add new review to list
//                 setHallReviews((prev) => [...prev, data.data || data]);
//                 setNewReview({ rating: 5, comment: "" });
//                 setShowReviewModal(false);
//               } catch (err) {
//                 console.error(err);
//                 alert("Failed to add review. Check console for details.");
//               }
//             }}
//             className="space-y-4"
//           >
//             <div>
//               <label className="block mb-1 font-medium">Rating</label>
//               <input
//                 type="number"
//                 min={1}
//                 max={5}
//                 value={newReview.rating}
//                 onChange={(e) =>
//                   setNewReview((prev) => ({ ...prev, rating: Number(e.target.value) }))
//                 }
//                 className="w-full border rounded px-2 py-1"
//               />
//             </div>
//             <div>
//               <label className="block mb-1 font-medium">Comment</label>
//               <textarea
//                 value={newReview.comment}
//                 onChange={(e) =>
//                   setNewReview((prev) => ({ ...prev, comment: e.target.value }))
//                 }
//                 className="w-full border rounded px-2 py-1"
//               />
//             </div>
//             <button
//               type="submit"
//               className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//             >
//               Submit
//             </button>
//           </form>
//         </Modal>
//       )}

//     </div>
    

//   );
// };

// export default HallDetails;


// STEP 0003 $$$$$$$$$$$$$$$$$$$$$$$$$$$$$
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import StarRating from '../components/UI/StarRating';
import Modal from '../components/UI/Modal';
import { MapPin, Users, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Hall {
  id: number;
  name: string;
  description: string;
  location: string;
  capacity: number;
  pricePerDay: number;
  rating: number;
  totalReviews: number;
  images: string[];
}

interface Review {
  id: number;
  username: string;
  rating: number;
  comment: string;
  reviewDate: string;
  reply?: string; // ✅ support reply
}

const HallDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [hall, setHall] = useState<Hall | null>(null);
  const [hallReviews, setHallReviews] = useState<Review[]>([]);
  const [averageRating, setAverageRating] = useState<number>(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  // ✅ Reply state
  const [editingReplyId, setEditingReplyId] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch hall
        const hallRes = await fetch(`http://localhost:8085/api/halls/${id}`);
        const hallData = await hallRes.json();

        let imageArray: string[] = [];
        if (Array.isArray(hallData.images)) {
          imageArray = hallData.images;
        } else if (typeof hallData.images === 'string' && hallData.images.trim() !== '') {
          imageArray = [hallData.images];
        }

        setHall({
          id: hallData.id ?? 0,
          name: hallData.name ?? 'Unnamed Hall',
          description: hallData.description ?? '',
          location: hallData.location ?? 'Unknown',
          capacity: Number(hallData.capacity) || 0,
          pricePerDay: Number(hallData.pricePerDay) || 0,
          rating: Number(hallData.rating) || 0,
          totalReviews: Number(hallData.totalReviews) || 0,
          images: imageArray,
        });

        // Fetch reviews
        const reviewRes = await fetch(`http://localhost:8085/api/reviews/hall/${id}`);
        const reviewData = await reviewRes.json();
        setHallReviews(Array.isArray(reviewData.data) ? reviewData.data : []);

        // Fetch average rating
        const avgRes = await fetch(`http://localhost:8085/api/reviews/hall/${id}/average-rating`);
        const avgData = await avgRes.json();
        setAverageRating(typeof avgData.data === 'number' ? avgData.data : 0);
      } catch (error) {
        console.error('Error fetching hall details:', error);
        setHall(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Image navigation
  const nextImage = () => {
    if (!hall || hall.images.length === 0) return;
    setCurrentImageIndex((prev) => (prev + 1) % hall.images.length);
  };
  const prevImage = () => {
    if (!hall || hall.images.length === 0) return;
    setCurrentImageIndex((prev) => (prev - 1 + hall.images.length) % hall.images.length);
  };

  // ✅ Reply submit
  const handleReplySubmit = async (reviewId: number) => {
    try {
      const review = hallReviews.find((r) => r.id === reviewId);
      if (!review) return;

      const payload = { ...review, reply: replyText };

      const res = await fetch(`http://localhost:8085/api/reviews/${reviewId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Failed to update reply');
      const data = await res.json();

      setHallReviews((prev) =>
        prev.map((r) => (r.id === reviewId ? { ...r, reply: data.data.reply } : r))
      );

      setEditingReplyId(null);
      setReplyText('');
    } catch (err) {
      console.error(err);
      alert('Failed to save reply');
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-600">Loading...</div>;
  }
  if (!hall) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Hall not found</h2>
          <Link to="/halls" className="text-blue-600 hover:text-blue-700">
            Back to halls
          </Link>
        </div>
      </div>
    );
  }

  // fallback image
  const displayImages = hall.images.length > 0 ? hall.images : ['/images/default-hall.jpg'];
  const getImageSrc = (img: string) => (img.startsWith('http') ? img : `http://localhost:8085/images/${img}`);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Image Gallery */}
      <div className="relative h-96 bg-gray-900">
        <img src={getImageSrc(displayImages[currentImageIndex])} alt={hall.name} className="w-full h-96 object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        {displayImages.length > 1 && (
          <>
            <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2">
              <ChevronLeft className="h-6 w-6 text-gray-800" />
            </button>
            <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2">
              <ChevronRight className="h-6 w-6 text-gray-800" />
            </button>
          </>
        )}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {displayImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-3 h-3 rounded-full ${index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'}`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Hall Info */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{hall.name}</h1>
            <div className="flex items-center text-gray-600 mb-2">
              <MapPin className="h-5 w-5 mr-2" /> <span>{hall.location}</span>
            </div>
            <div className="flex items-center space-x-2 mb-4">
              <StarRating rating={averageRating} size={20} />
              <span className="ml-2 text-lg font-medium">{averageRating.toFixed(1)}</span>
              <span className="ml-1 text-gray-500">({hallReviews.length} reviews)</span>
            </div>
            <p className="text-gray-600">{hall.description}</p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                <Users className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Capacity</p>
                  <p className="text-lg font-semibold">{hall.capacity} guests</p>
                </div>
              </div>
              <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Price per day</p>
                  <p className="text-lg font-semibold">LKR {hall.pricePerDay.toLocaleString()}/day</p>
                </div>
              </div>
              <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                <Star className="h-8 w-8 text-yellow-500 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Rating</p>
                  <p className="text-lg font-semibold">{averageRating.toFixed(1)}/5</p>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold text-gray-900">Reviews</h2>
              <button onClick={() => setShowReviewModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                Add Review
              </button>
            </div>

            {hallReviews.length === 0 ? (
              <p className="text-gray-600">No reviews yet.</p>
            ) : (
              hallReviews.map((review) => (
                <div key={review.id} className="border-b border-gray-200 py-4">
                  <div className="flex items-center mb-1">
                    <StarRating rating={review.rating} size={16} />
                    <span className="ml-2 text-gray-700 font-medium">{review.username}</span>
                  </div>
                  <p className="text-gray-600">{review.comment}</p>
                  <p className="text-gray-400 text-sm">{new Date(review.reviewDate).toLocaleDateString()}</p>

                  {/* ✅ Reply Section */}
                  <div className="mt-2 ml-6 border-l pl-4">
                    {editingReplyId === review.id ? (
                      <div>
                        <textarea value={replyText} onChange={(e) => setReplyText(e.target.value)} className="w-full border rounded px-2 py-1" />
                        <div className="mt-2 flex space-x-2">
                          <button onClick={() => handleReplySubmit(review.id)} className="bg-green-600 text-white px-3 py-1 rounded">Save</button>
                          <button onClick={() => { setEditingReplyId(null); setReplyText(''); }} className="bg-gray-400 text-white px-3 py-1 rounded">Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <>
                        {review.reply ? <p className="text-blue-700 italic">Reply: {review.reply}</p> : <p className="text-gray-500 italic">No reply yet.</p>}
                        {user && (user.role === 'ADMIN' || user.role === 'SERVICE_PROVIDER') && (
                          <button onClick={() => { setEditingReplyId(review.id); setReplyText(review.reply || ''); }} className="text-sm text-blue-600 hover:underline mt-1">
                            {review.reply ? 'Edit Reply' : 'Add Reply'}
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Sidebar Booking */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Book This Hall</h2>
            <Link to={`/booking?hall=${hall.id}`} className="block text-center bg-blue-600 text-white px-4 py-3 rounded-md hover:bg-blue-700">
              Book Now
            </Link>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && user && (
        <Modal isOpen={showReviewModal} title="Add Review" onClose={() => setShowReviewModal(false)}>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                const payload = {
                  userId: user.id,
                  hallId: hall?.id,
                  rating: newReview.rating,
                  comment: newReview.comment,
                  reviewDate: new Date().toISOString(),
                };
                const res = await fetch(`http://localhost:8085/api/reviews`, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(payload),
                });
                if (!res.ok) throw new Error('Failed to add review');
                const data = await res.json();
                setHallReviews((prev) => [...prev, data.data || data]);
                setNewReview({ rating: 5, comment: '' });
                setShowReviewModal(false);
              } catch (err) {
                console.error(err);
                alert('Failed to add review');
              }
            }}
            className="space-y-4"
          >
            <div>
              <label className="block mb-1 font-medium">Rating</label>
              <input type="number" min={1} max={5} value={newReview.rating} onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })} className="w-full border rounded px-2 py-1" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Comment</label>
              <textarea value={newReview.comment} onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })} className="w-full border rounded px-2 py-1" />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Submit</button>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default HallDetails;
