// import React, { useState } from 'react';
// import { mockHalls } from '../../data/mockData';
// import { Plus, Edit, Trash2, MapPin, Users, DollarSign, Star, Eye } from 'lucide-react';
// import Modal from '../../components/UI/Modal';

// const AdminHalls: React.FC = () => {
//   const [halls, setHalls] = useState(mockHalls);
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [selectedHall, setSelectedHall] = useState<any>(null);
//   const [formData, setFormData] = useState({
//     name: '',
//     location: '',
//     capacity: '',
//     description: '',
//     price_per_day: '',
//     images: [''],
//     amenities: ['']
//   });

//   const resetForm = () => {
//     setFormData({
//       name: '',
//       location: '',
//       capacity: '',
//       description: '',
//       price_per_day: '',
//       images: [''],
//       amenities: ['']
//     });
//   };

//   const handleAddHall = (e: React.FormEvent) => {
//     e.preventDefault();
//     const newHall = {
//       id: Date.now().toString(),
//       name: formData.name,
//       location: formData.location,
//       capacity: parseInt(formData.capacity),
//       description: formData.description,
//       price_per_day: parseInt(formData.price_per_day),
//       images: formData.images.filter(img => img.trim()),
//       amenities: formData.amenities.filter(amenity => amenity.trim()),
//       rating: 0,
//       totalReviews: 0
//     };
    
//     setHalls([...halls, newHall]);
//     setShowAddModal(false);
//     resetForm();
//   };

//   const handleEditHall = (e: React.FormEvent) => {
//     e.preventDefault();
//     const updatedHalls = halls.map(hall =>
//       hall.id === selectedHall.id
//         ? {
//             ...hall,
//             name: formData.name,
//             location: formData.location,
//             capacity: parseInt(formData.capacity),
//             description: formData.description,
//             price_per_day: parseInt(formData.price_per_day),
//             images: formData.images.filter(img => img.trim()),
//             amenities: formData.amenities.filter(amenity => amenity.trim())
//           }
//         : hall
//     );
    
//     setHalls(updatedHalls);
//     setShowEditModal(false);
//     setSelectedHall(null);
//     resetForm();
//   };

//   const handleDeleteHall = (hallId: string) => {
//     if (confirm('Are you sure you want to delete this hall?')) {
//       setHalls(halls.filter(hall => hall.id !== hallId));
//     }
//   };

//   const openEditModal = (hall: any) => {
//     setSelectedHall(hall);
//     setFormData({
//       name: hall.name,
//       location: hall.location,
//       capacity: hall.capacity.toString(),
//       description: hall.description,
//       price_per_day: hall.price_per_day.toString(),
//       images: hall.images.length ? hall.images : [''],
//       amenities: hall.amenities.length ? hall.amenities : ['']
//     });
//     setShowEditModal(true);
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleArrayInputChange = (index: number, value: string, field: 'images' | 'amenities') => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: prev[field].map((item, i) => i === index ? value : item)
//     }));
//   };

//   const addArrayField = (field: 'images' | 'amenities') => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: [...prev[field], '']
//     }));
//   };

//   const removeArrayField = (index: number, field: 'images' | 'amenities') => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: prev[field].filter((_, i) => i !== index)
//     }));
//   };

//   const HallForm = ({ onSubmit, title }: { onSubmit: (e: React.FormEvent) => void; title: string }) => (
//     <form onSubmit={onSubmit} className="space-y-6">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Hall Name</label>
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleInputChange}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             required
//           />
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
//           <input
//             type="text"
//             name="location"
//             value={formData.location}
//             onChange={handleInputChange}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             required
//           />
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
//           <input
//             type="number"
//             name="capacity"
//             value={formData.capacity}
//             onChange={handleInputChange}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             required
//           />
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Price per Day</label>
//           <input
//             type="number"
//             name="price_per_day"
//             value={formData.price_per_day}
//             onChange={handleInputChange}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             required
//           />
//         </div>
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
//         <textarea
//           name="description"
//           value={formData.description}
//           onChange={handleInputChange}
//           rows={3}
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           required
//         />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Images (URLs)</label>
//         {formData.images.map((image, index) => (
//           <div key={index} className="flex items-center space-x-2 mb-2">
//             <input
//               type="url"
//               value={image}
//               onChange={(e) => handleArrayInputChange(index, e.target.value, 'images')}
//               className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               placeholder="https://example.com/image.jpg"
//             />
//             {formData.images.length > 1 && (
//               <button
//                 type="button"
//                 onClick={() => removeArrayField(index, 'images')}
//                 className="text-red-600 hover:text-red-700"
//               >
//                 <Trash2 className="h-4 w-4" />
//               </button>
//             )}
//           </div>
//         ))}
//         <button
//           type="button"
//           onClick={() => addArrayField('images')}
//           className="text-blue-600 hover:text-blue-700 text-sm"
//         >
//           + Add Image
//         </button>
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Amenities</label>
//         {formData.amenities.map((amenity, index) => (
//           <div key={index} className="flex items-center space-x-2 mb-2">
//             <input
//               type="text"
//               value={amenity}
//               onChange={(e) => handleArrayInputChange(index, e.target.value, 'amenities')}
//               className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               placeholder="e.g., Air Conditioning"
//             />
//             {formData.amenities.length > 1 && (
//               <button
//                 type="button"
//                 onClick={() => removeArrayField(index, 'amenities')}
//                 className="text-red-600 hover:text-red-700"
//               >
//                 <Trash2 className="h-4 w-4" />
//               </button>
//             )}
//           </div>
//         ))}
//         <button
//           type="button"
//           onClick={() => addArrayField('amenities')}
//           className="text-blue-600 hover:text-blue-700 text-sm"
//         >
//           + Add Amenity
//         </button>
//       </div>

//       <div className="flex space-x-3">
//         <button
//           type="button"
//           onClick={() => {
//             setShowAddModal(false);
//             setShowEditModal(false);
//             resetForm();
//           }}
//           className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors"
//         >
//           Cancel
//         </button>
//         <button
//           type="submit"
//           className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
//         >
//           {title}
//         </button>
//       </div>
//     </form>
//   );

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-2xl font-bold text-gray-900">Hall Management</h1>
//               <p className="text-gray-600 mt-1">Manage your halls and their details</p>
//             </div>
//             <button
//               onClick={() => setShowAddModal(true)}
//               className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//             >
//               <Plus className="h-4 w-4 mr-2" />
//               Add New Hall
//             </button>
//           </div>
//         </div>

//         {/* Halls Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
//           {halls.map((hall) => (
//             <div key={hall.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
//               <div className="relative">
//                 <img
//                   src={hall.images[0]}
//                   alt={hall.name}
//                   className="w-full h-48 object-cover"
//                 />
//                 <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 shadow-md">
//                   <div className="flex items-center space-x-1">
//                     <Star className="h-4 w-4 text-yellow-500" />
//                     <span className="text-sm font-medium">{hall.rating}</span>
//                   </div>
//                 </div>
//               </div>

//               <div className="p-6">
//                 <h3 className="text-xl font-bold text-gray-900 mb-2">{hall.name}</h3>
                
//                 <div className="space-y-2 mb-4">
//                   <div className="flex items-center text-gray-600">
//                     <MapPin className="h-4 w-4 mr-2" />
//                     <span className="text-sm">{hall.location}</span>
//                   </div>
//                   <div className="flex items-center text-gray-600">
//                     <Users className="h-4 w-4 mr-2" />
//                     <span className="text-sm">Up to {hall.capacity} guests</span>
//                   </div>
//                   <div className="flex items-center text-gray-600">
//                     <DollarSign className="h-4 w-4 mr-2" />
//                     <span className="text-sm">LKR{hall.price_per_day.toLocaleString()}/day</span>
//                   </div>
//                 </div>

//                 <p className="text-gray-600 text-sm mb-4 line-clamp-2">
//                   {hall.description}
//                 </p>

//                 <div className="flex space-x-2">
//                   <button
//                     onClick={() => window.open(`/hall/${hall.id}`, '_blank')}
//                     className="flex-1 flex items-center justify-center px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
//                   >
//                     <Eye className="h-4 w-4 mr-1" />
//                     View
//                   </button>
//                   <button
//                     onClick={() => openEditModal(hall)}
//                     className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
//                   >
//                     <Edit className="h-4 w-4 mr-1" />
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => handleDeleteHall(hall.id)}
//                     className="flex-1 flex items-center justify-center px-3 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
//                   >
//                     <Trash2 className="h-4 w-4 mr-1" />
//                     Delete
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {halls.length === 0 && (
//           <div className="bg-white rounded-xl shadow-lg p-12 text-center">
//             <div className="text-gray-400 mb-4">
//               <Plus className="h-16 w-16 mx-auto" />
//             </div>
//             <h3 className="text-xl font-medium text-gray-900 mb-2">No halls added yet</h3>
//             <p className="text-gray-600 mb-6">Start by adding your first hall to the system</p>
//             <button
//               onClick={() => setShowAddModal(true)}
//               className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
//             >
//               Add Your First Hall
//             </button>
//           </div>
//         )}

//         {/* Add Hall Modal */}
//         <Modal
//           isOpen={showAddModal}
//           onClose={() => setShowAddModal(false)}
//           title="Add New Hall"
//           size="lg"
//         >
//           <HallForm onSubmit={handleAddHall} title="Add Hall" />
//         </Modal>

//         {/* Edit Hall Modal */}
//         <Modal
//           isOpen={showEditModal}
//           onClose={() => setShowEditModal(false)}
//           title="Edit Hall"
//           size="lg"
//         >
//           <HallForm onSubmit={handleEditHall} title="Update Hall" />
//         </Modal>
//       </div>
//     </div>
//   );
// };

// export default AdminHalls;
// src/pages/admin/AdminHalls.tsx
// src/pages/admin/AdminHalls.tsx
// src/pages/admin/AdminHalls.tsx
import React, { useState, useRef, useEffect, ChangeEvent } from 'react';
import { Plus, Edit, Trash2, MapPin, Users, DollarSign, Star, Eye } from 'lucide-react';
import Modal from '../../components/UI/Modal';
import HallForm, { HallFormData } from '../HallForm';

interface Hall {
  id: string;
  name: string;
  location: string;
  capacity: number;
  pricePerDay: number;
  description: string;
  images: string; // single string: filename only
  rating: number;
  totalReviews: number;
}

const AdminHalls: React.FC = () => {
  const [halls, setHalls] = useState<Hall[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedHall, setSelectedHall] = useState<Hall | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const firstInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<HallFormData>({
    name: '',
    location: '',
    capacity: '',
    price_per_day: '',
    description: '',
    images: ''
  });

  useEffect(() => {
    if (showAddModal || showEditModal) {
      const timer = setTimeout(() => firstInputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [showAddModal, showEditModal]);

  // Fetch halls from backend
  useEffect(() => {
    const fetchHalls = async () => {
      try {
        const response = await fetch('http://localhost:8085/api/halls');
        if (!response.ok) throw new Error('Failed to fetch halls');
        const data = await response.json();
        setHalls(data);
      } catch (err: unknown) {
        console.error(err);
        showToast(err instanceof Error ? err.message : 'Unexpected error');
      }
    };
    fetchHalls();
  }, []);

  const resetForm = () => {
    setFormData({
      name: '',
      location: '',
      capacity: '',
      price_per_day: '',
      description: '',
      images: ''
    });
    setSelectedHall(null);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Add Hall
  const handleAddHall = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        location: formData.location,
        capacity: Number(formData.capacity) || 0,
        price_per_day: parseFloat(formData.price_per_day) || 0,
        description: formData.description,
        images: formData.images.split('/').pop() || '' // filename only
      };

      const response = await fetch ('http://localhost:8085/api/halls', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to add hall');
      }

      const data = await response.json();
      const newHall: Hall = {
        id: data.id || crypto.randomUUID(),
        rating: data.rating || 0,
        totalReviews: data.totalReviews || 0,
        pricePerDay: payload.price_per_day,
        ...payload
      };

      setHalls(prev => [...prev, newHall]);
      setShowAddModal(false);
      resetForm();
      showToast('Hall added successfully!');
    } catch (err: any) {
      console.error(err);
      showToast(err.message || 'Failed to add hall');
    }
  };

  // Open Edit Modal
  const openEditModal = (hall: Hall) => {
    setSelectedHall(hall);
    setFormData({
      name: hall.name || '',
      location: hall.location || '',
      capacity: hall.capacity != null ? hall.capacity.toString() : '',
      price_per_day: hall.pricePerDay != null ? hall.pricePerDay.toString() : '',
      description: hall.description || '',
      images: hall.images ? hall.images.split('/').pop() || '' : '' // only filename
    });
    setShowEditModal(true);
  };

  // Edit Hall
  const handleEditHall = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHall) return;

    try {
      const payload = {
        name: formData.name,
        location: formData.location,
        capacity: Number(formData.capacity),
        price_per_day: parseFloat(formData.price_per_day),
        description: formData.description,
        images: formData.images.split('/').pop() || '' // filename only
      };

      const response = await fetch(`http://localhost:8085/api/halls/${selectedHall.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to update hall');
      }

      setHalls(prev =>
        prev.map(h => (h.id === selectedHall.id ? { ...h, ...payload } : h))
      );

      setShowEditModal(false);
      resetForm();
      showToast('Hall updated successfully!');
    } catch (err: any) {
      console.error(err);
      showToast(err.message || 'Failed to update hall');
    }
  };

  // Delete Hall
  const handleDeleteHall = async (hallId: string) => {
    if (!confirm('Are you sure you want to delete this hall?')) return;

    try {
      const response = await fetch(`http://localhost:8085/api/halls/${hallId}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete hall');

      setHalls(prev => prev.filter(h => h.id !== hallId));
      showToast('Hall deleted successfully!');
    } catch (err: any) {
      console.error(err);
      showToast(err.message || 'Failed to delete hall');
    }
  };

  const cancelForm = () => {
    setShowAddModal(false);
    setShowEditModal(false);
    resetForm();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {toastMessage && (
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
            <div className="bg-green-500 text-white px-6 py-3 rounded-md shadow-md">
              {toastMessage}
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Hall Management</h1>
            <p className="text-gray-600 mt-1">Manage your halls and their details</p>
          </div>
          <button
            onClick={() => { resetForm(); setShowAddModal(true); }}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <Plus className="h-4 w-4 mr-2" /> Add New Hall
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {halls.map(hall => (
            <div key={hall.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="relative">
                <img
                  src={
                    hall.images && hall.images.trim() !== ''
                      ? hall.images.startsWith('http')
                        ? hall.images
                        : `http://localhost:8085/images/${hall.images}`
                      : '/images/default-hall.jpg'
                  }
                  alt={hall.name || 'Hall Image'}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 shadow-md flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm font-medium">{hall.rating ?? 0}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{hall.name}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600"><MapPin className="h-4 w-4 mr-2" />{hall.location}</div>
                  <div className="flex items-center text-gray-600"><Users className="h-4 w-4 mr-2" />Up to {hall.capacity} guests</div>
                  <div className="flex items-center text-gray-600"><DollarSign className="h-4 w-4 mr-2" />LKR {Number(hall.pricePerDay).toLocaleString()}/day</div>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{hall.description}</p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => window.open(`/hall/${hall.id}`, '_blank')}
                    className="flex-1 flex items-center justify-center px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                  >
                    <Eye className="h-4 w-4 mr-1" />View
                  </button>
                  <button
                    onClick={() => openEditModal(hall)}
                    className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200"
                  >
                    <Edit className="h-4 w-4 mr-1" />Edit
                  </button>
                  <button
                    onClick={() => handleDeleteHall(hall.id)}
                    className="flex-1 flex items-center justify-center px-3 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {halls.length === 0 && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="text-gray-400 mb-4"><Plus className="h-16 w-16 mx-auto" /></div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No halls added yet</h3>
            <p className="text-gray-600 mb-6">Start by adding your first hall to the system</p>
            <button onClick={() => setShowAddModal(true)} className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700">Add Your First Hall</button>
          </div>
        )}

        {/* Modals */}
        <Modal isOpen={showAddModal} onClose={cancelForm} title="Add New Hall" size="lg">
          <HallForm
            formData={formData}
            onChange={handleInputChange}
            onArrayChange={() => {}}
            addArrayField={() => {}}
            removeArrayField={() => {}}
            onSubmit={handleAddHall}
            title="Add Hall"
            firstInputRef={firstInputRef}
            onCancel={cancelForm}
          />
        </Modal>

        <Modal isOpen={showEditModal} onClose={cancelForm} title="Edit Hall" size="lg">
          <HallForm
            formData={formData}
            onChange={handleInputChange}
            onArrayChange={() => {}}
            addArrayField={() => {}}
            removeArrayField={() => {}}
            onSubmit={handleEditHall}
            title="Update Hall"
            firstInputRef={firstInputRef}
            onCancel={cancelForm}
          />
        </Modal>
      </div>
    </div>
  );
};

export default AdminHalls;
