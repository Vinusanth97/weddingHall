// import React, { useState, useEffect } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { useLanguage } from '../contexts/LanguageContext';
// import { mockHalls, mockServices } from '../data/mockData';
// import StarRating from '../components/UI/StarRating';
// import { Search, Filter, MapPin, Users, DollarSign, Calendar } from 'lucide-react';

// const Halls: React.FC = () => {
//   const { t } = useLanguage();
//   const location = useLocation();
//   const [searchTerm, setSearchTerm] = useState('');
//   const [locationFilter, setLocationFilter] = useState('');
//   const [capacityFilter, setCapacityFilter] = useState('');
//   const [priceRange, setPriceRange] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState<string>('');
//   const [successMessage, setSuccessMessage] = useState('');

//   // Show success message if navigated from login
//   useEffect(() => {
//     if (location.state && (location.state as any).message) {
//       setSuccessMessage((location.state as any).message);

//       // Remove the message from history to avoid showing again
//       window.history.replaceState({}, document.title);

//       // Optional: hide message after 5 seconds
//       const timer = setTimeout(() => setSuccessMessage(''), 5000);
//       return () => clearTimeout(timer);
//     }
//   }, [location]);

//   // Filter halls
//   const filteredHalls = mockHalls.filter(hall => {
//     const matchesSearch = hall.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       hall.location.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesLocation = !locationFilter || hall.location.includes(locationFilter);
//     const matchesCapacity = !capacityFilter || hall.capacity >= parseInt(capacityFilter);
//     const matchesPrice = !priceRange || (
//       priceRange === 'low' && hall.price_per_day <= 20000 ||
//       priceRange === 'medium' && hall.price_per_day > 20000 && hall.price_per_day <= 30000 ||
//       priceRange === 'high' && hall.price_per_day > 30000
//     );
//     return matchesSearch && matchesLocation && matchesCapacity && matchesPrice;
//   });

//   const categories = [...new Set(mockServices.map(service => service.category))];
//   const filteredServices = selectedCategory
//     ? mockServices.filter(service => service.category === selectedCategory)
//     : [];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Success Message */}
//       {successMessage && (
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
//           <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-md text-center">
//             {successMessage}
//           </div>
//         </div>
//       )}

//       {/* Header Section */}
//       <div className="bg-white shadow-sm border-b">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

//           {/* Title and Dropdown in one row */}
//           <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
//             <div className="text-center md:text-left md:flex-1">
//               <h1 className="text-4xl font-bold text-gray-900 mb-2 md:mb-0">Find Your Perfect Hall</h1>
//               <p className="text-xl text-gray-600">Discover amazing venues for your special events</p>
//             </div>

//             <div className="md:flex-1 flex justify-center md:justify-end">
//               <select
//                 value={selectedCategory}
//                 onChange={(e) => setSelectedCategory(e.target.value)}
//                 className="border border-gray-300 rounded-md px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               >
//                 <option value="">Select Additional Service Category</option>
//                 {categories.map(category => (
//                   <option key={category} value={category}>
//                     {category}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* Services for selected category */}
//           {selectedCategory && (
//             <div className="mb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//               <h2 className="text-2xl font-semibold text-gray-800 mb-4">Services in "{selectedCategory}"</h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                 {filteredServices.map(service => (
//                   <div key={service.id} className="border rounded-lg p-4 shadow-sm bg-white">
//                     {service.image && (
//                       <img
//                         src={service.image}
//                         alt={service.name}
//                         className="w-full h-40 object-cover rounded-md mb-3"
//                       />
//                     )}
//                     <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
//                     <p className="text-sm text-gray-600 mb-2">{service.description}</p>
//                     <p className="text-sm font-medium text-gray-800 mb-1">LKR{service.price.toLocaleString()}</p>
//                     <p className="text-sm text-gray-700 mb-1">
//                       <strong>Provider:</strong> {service.serviceProviderName}
//                     </p>
//                     <p className="text-sm text-gray-700">
//                       <strong>Phone:</strong> {service.phoneNumber}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Search and Filters */}
//           <div className="bg-gray-50 rounded-lg p-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
//               <div className="lg:col-span-2">
//                 <div className="relative">
//                   <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
//                   <input
//                     type="text"
//                     placeholder="Search halls or locations..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <select
//                   value={locationFilter}
//                   onChange={(e) => setLocationFilter(e.target.value)}
//                   className="w-full py-3 px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 >
//                   <option value="">All Locations</option>
//                   <option value="Chennai">Chennai</option>
//                   <option value="Mumbai">Mumbai</option>
//                   <option value="Bangalore">Bangalore</option>
//                 </select>
//               </div>

//               <div>
//                 <select
//                   value={capacityFilter}
//                   onChange={(e) => setCapacityFilter(e.target.value)}
//                   className="w-full py-3 px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 >
//                   <option value="">Any Capacity</option>
//                   <option value="100">100+ guests</option>
//                   <option value="300">300+ guests</option>
//                   <option value="500">500+ guests</option>
//                 </select>
//               </div>

//               <div>
//                 <select
//                   value={priceRange}
//                   onChange={(e) => setPriceRange(e.target.value)}
//                   className="w-full py-3 px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 >
//                   <option value="">Any Price</option>
//                   <option value="low">Under LKR20,000</option>
//                   <option value="medium">LKR20,000 - LKR30,000</option>
//                   <option value="high">Above LKR30,000</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Results Section */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="flex justify-between items-center mb-6">
//           <p className="text-gray-600">
//             Showing {filteredHalls.length} of {mockHalls.length} halls
//           </p>
//           <div className="flex items-center space-x-2">
//             <Filter className="h-5 w-5 text-gray-400" />
//             <select className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
//               <option>Sort by Relevance</option>
//               <option>Price: Low to High</option>
//               <option>Price: High to Low</option>
//               <option>Rating: High to Low</option>
//               <option>Capacity: High to Low</option>
//             </select>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {filteredHalls.map((hall) => (
//             <div key={hall.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
//               <div className="relative">
//                 <img
//                   src={hall.images[0]}
//                   alt={hall.name}
//                   className="w-full h-48 object-cover"
//                 />
//                 <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 shadow-md">
//                   <div className="flex items-center space-x-1">
//                     <StarRating rating={hall.rating} size={16} />
//                     <span className="text-sm font-medium text-gray-900">{hall.rating}</span>
//                   </div>
//                 </div>
//               </div>

//               <div className="p-6">
//                 <h3 className="text-xl font-bold text-gray-900 mb-2">{hall.name}</h3>

//                 <div className="flex items-center text-gray-600 mb-2">
//                   <MapPin className="h-4 w-4 mr-1" />
//                   <span className="text-sm">{hall.location}</span>
//                 </div>

//                 <div className="flex items-center text-gray-600 mb-4">
//                   <Users className="h-4 w-4 mr-1" />
//                   <span className="text-sm">Up to {hall.capacity} guests</span>
//                 </div>

//                 <p className="text-gray-600 text-sm mb-4 line-clamp-2">
//                   {hall.description}
//                 </p>

//                 <div className="flex items-center justify-between mb-4">
//                   <div className="flex items-center">
//                     <DollarSign className="h-4 w-4 text-green-600 mr-1" />
//                     <span className="text-lg font-bold text-green-600">
//                       LKR{hall.price_per_day.toLocaleString()}
//                     </span>
//                     <span className="text-sm text-gray-500 ml-1">/day</span>
//                   </div>
//                   <div className="text-sm text-gray-500">
//                     {hall.totalReviews} reviews
//                   </div>
//                 </div>

//                 <div className="flex space-x-2 mb-4">
//                   {hall.amenities.slice(0, 3).map((amenity, index) => (
//                     <span
//                       key={index}
//                       className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
//                     >
//                       {amenity}
//                     </span>
//                   ))}
//                   {hall.amenities.length > 3 && (
//                     <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
//                       +{hall.amenities.length - 3} more
//                     </span>
//                   )}
//                 </div>

//                 <div className="flex space-x-2">
//                   <Link
//                     to={`/hall/${hall.id}`}
//                     className="flex-1 bg-gray-100 text-gray-700 text-center py-2 px-4 rounded-md hover:bg-gray-200 transition-colors"
//                   >
//                     View Details
//                   </Link>
//                   <Link
//                     to={`/booking?hall=${hall.id}`}
//                     className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center"
//                   >
//                     <Calendar className="h-4 w-4 mr-1" />
//                     {t('book')}
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {filteredHalls.length === 0 && (
//           <div className="text-center py-12">
//             <div className="text-gray-400 mb-4">
//               <Search className="h-16 w-16 mx-auto" />
//             </div>
//             <h3 className="text-xl font-medium text-gray-900 mb-2">No halls found</h3>
//             <p className="text-gray-600">Try adjusting your search criteria or filters</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Halls;
// src/pages/Halls.tsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Filter, MapPin, Users, Calendar } from 'lucide-react';
import StarRating from '../components/UI/StarRating';
import { useLanguage } from "../contexts/LanguageContext";


const Halls: React.FC = () => {
  const location = useLocation();
    const { t } = useLanguage();
  

  const [halls, setHalls] = useState<any[]>([]);
  const [hallsWithReviews, setHallsWithReviews] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [capacityFilter, setCapacityFilter] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:8085/api/halls')
      .then(res => res.json())
      .then(data => setHalls(data))
      .catch(err => console.error('Error fetching halls:', err));

    fetch('http://localhost:8085/api/halls/with-reviews')
      .then(res => res.json())
      .then(data => {
        const mapped = data.map((h: any) => ({
          ...h,
          totalReviews: h.totalReviews ?? 0,
          averageRating: h.averageRating ?? 0,
        }));
        setHallsWithReviews(mapped);
      })
      .catch(err => console.error('Error fetching reviews:', err));

    fetch('http://localhost:8085/api/services')
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error('Error fetching services:', err));
  }, []);

  useEffect(() => {
    if (location.state && (location.state as any).message) {
      setSuccessMessage((location.state as any).message);
      window.history.replaceState({}, document.title);
      const timer = setTimeout(() => setSuccessMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [location]);

  const getReviewCount = (hallId: number) => {
    const found = hallsWithReviews.find(h => h.id === hallId);
    return found ? found.totalReviews : 0;
  };

  const getAverageRating = (hallId: number) => {
    const found = hallsWithReviews.find(h => h.id === hallId);
    return found ? found.averageRating : 0;
  };

  const filteredHalls = halls.filter(hall => {
    const matchesSearch =
      hall.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hall.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLocation = !locationFilter || hall.location.includes(locationFilter);
    const matchesCapacity = !capacityFilter || hall.capacity >= parseInt(capacityFilter);
    const matchesPrice =
      !priceRange ||
      (priceRange === 'low' && hall.pricePerDay <= 25000) ||
      (priceRange === 'medium' && hall.pricePerDay > 25000 && hall.pricePerDay <= 50000) ||
      (priceRange === 'high' && hall.pricePerDay > 50000);

    return matchesSearch && matchesLocation && matchesCapacity && matchesPrice;
  });

  const categories = [...new Set(services.map(service => service.category))];
  const filteredServices = selectedCategory
    ? services.filter(service => service.category === selectedCategory)
    : [];

  return (
    <div className="min-h-screen bg-gray-50">
      {successMessage && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-md text-center">
            {successMessage}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
            <div className="text-center md:text-left md:flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-2 md:mb-0">
                {t("Find_your_perfect_hall")}
              </h1>
              <p className="text-xl text-gray-600">
                {t("Discover_amazing_venues_for_your_special_events")}
              </p>
            </div>

            <div className="md:flex-1 flex justify-center md:justify-end">
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-md px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">{t("Select_Additional_Service_Category")}</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {t(category)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Services */}
          {selectedCategory && (
            <div className="mb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Services in "{selectedCategory}"
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredServices.map(service => (
                                      <div
                        key={service.id}
                        className="border rounded-lg p-4 shadow-sm bg-white relative overflow-hidden flex"
                      >
                        {/* Content on the left */}
                        <div className="w-1/2 flex-1 z-10">
                          <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
                          <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                          <p className="text-sm font-medium text-gray-800 mb-1">
                            LKR {service.price.toLocaleString()}
                          </p>
                          <p className="text-sm text-gray-700 mb-1">
                            <strong>Provider:</strong> {service.userName}
                          </p>
                          <p className="text-sm text-gray-700">
                            <strong>Phone:</strong> {service.phone}
                          </p>
                        </div>

                        {/* Image on the right half */}
                        {service.images && (
                          <div
                            className="w-1/2 absolute top-0 right-0 h-full opacity-30"
                            style={{
                              backgroundImage: `url(${service.images})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                              zIndex: 0,
                            }}
                          />
                        )}
                      </div>
                ))}
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="lg:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder={t("Search_halls_or_locations")}
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <select
                value={locationFilter}
                onChange={e => setLocationFilter(e.target.value)}
                className="w-full py-3 px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">{t("All_Locations")}</option>
                <option value="Colombo">{t("Colombo")}</option>
                <option value="Gampaha">{t("Gampaha")}</option>
                <option value="Kalutara">{t("Kalutara")}</option>
                <option value="Kandy">{t("Kandy")}</option>
                <option value="Matale">{t("Matale")}</option>
                <option value="Nuwara Eliya">{t("Nuwara_Eliya")}</option>
                <option value="Galle">{t("Galle")}</option>
                <option value="Matara">{t("Matara")}</option>
                <option value="Hambantota">{t("Hambantota")}</option>
                <option value="Jaffna">{t("Jaffna")}</option>
                <option value="Kilinochchi">{t("Kilinochchi")}</option>
                <option value="Mannar">{t("Mannar")}</option>
                <option value="Vavuniya">{t("Vavuniya")}</option>
                <option value="Mullaitivu">{t("Mullaitivu")}</option>
                <option value="Batticaloa">{t("Batticaloa")}</option>
                <option value="Ampara">{t("Ampara")}</option>
                <option value="Trincomalee">{t("Trincomalee")}</option>
                <option value="Kurunegala">{t("Kurunegala")}</option>
                <option value="Puttalam">{t("Puttalam")}</option>
                <option value="Anuradhapura">{t("Anuradhapura")}</option>
                <option value="Polonnaruwa">{t("Polonnaruwa")}</option>
                <option value="Badulla">{t("Badulla")}</option>
                <option value="Monaragala">{t("Monaragala")}</option>
                <option value="Ratnapura">{t("Ratnapura")}</option>
                <option value="Kegalle">{t("Kegalle")}</option>

              </select>

              <div>
                <select
                  value={capacityFilter}
                  onChange={e => setCapacityFilter(e.target.value)}
                  className="w-full py-3 px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">{t("Any_Capacity")}</option>
                  <option value="250">250+ guests</option>
                  <option value="500">500+ guests</option>
                  <option value="750">750+ guests</option>
                </select>
              </div>

              <div>
                <select
                  value={priceRange}
                  onChange={e => setPriceRange(e.target.value)}
                  className="w-full py-3 px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">{t("Any_Price")}</option>
                  <option value="low">Under LKR25,000</option>
                  <option value="medium">LKR25,000 - LKR50,000</option>
                  <option value="high">Above LKR50,000</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Halls List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {filteredHalls.length} of {halls.length} halls
          </p>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option>{t("Sort_by_Relevance")}</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Rating: High to Low</option>
              <option>Capacity: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHalls.map(hall => (
            <div
              key={hall.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
            >
              <div className="relative">
                <img
                  src={hall.images ? `${hall.images}` : '/images/defaulthall.jpg'}
                  alt={hall.name}
                  className="w-full h-48 object-cover"
                />
                
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 shadow-md flex items-center space-x-1">
                  <StarRating rating={getAverageRating(hall.id)} size={16} />
                  <span className="text-sm font-medium text-gray-900">
                    {getAverageRating(hall.id).toFixed(1)}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t(hall.name)}</h3>

                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{t(hall.location)}</span>
                </div>

                <div className="flex items-center text-gray-600 mb-4">
                  <Users className="h-4 w-4 mr-1" />
                  <span className="text-sm">{hall.capacity} {t("guests")}</span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
               {t(hall.description)}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <span className="text-lg font-bold text-green-600">
                      {t("LKR")} {hall.pricePerDay?.toLocaleString() ?? '0'}/{t("day")}
                    </span>
                  </div>
                  <span className="ml-2 text-sm text-gray-500">
                    ({getReviewCount(hall.id)} {t("reviews")})
                  </span>
                </div>

                <div className="flex space-x-2">
                  <Link
                    to={`/hall/${hall.id}`}
                    className="flex-1 bg-gray-100 text-gray-700 text-center py-2 px-4 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    {t("View_Details")}
                  </Link>
                  <Link
                    to={`/booking?hall=${hall.id}`}
                    className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center"
                  >
                    <Calendar className="h-4 w-4 mr-1" />
                    {t("Book")}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredHalls.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No halls found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Halls;
