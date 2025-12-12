// import React, { useState } from 'react';
// import { mockServices } from '../../data/mockData';
// import { Plus, Edit, Trash2, DollarSign, PhoneCall, User } from 'lucide-react';
// import Modal from '../../components/UI/Modal';

// const AdminServices: React.FC = () => {
//   const [services, setServices] = useState(mockServices);
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [selectedService, setSelectedService] = useState<any>(null);
//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     price: '',
//     category: '',
//     serviceProviderName: '',
//     phoneNumber: ''
//   });

//   const resetForm = () => {
//     setFormData({
//       name: '',
//       description: '',
//       price: '',
//       category: '',
//       serviceProviderName: '',
//       phoneNumber: ''
//     });
//   };

//   const handleAddService = (e: React.FormEvent) => {
//     e.preventDefault();
//     const newService = {
//       id: Date.now().toString(),
//       name: formData.name,
//       description: formData.description,
//       price: parseInt(formData.price),
//       category: formData.category,
//       serviceProviderName: formData.serviceProviderName,
//       phoneNumber: formData.phoneNumber
//     };

//     setServices([...services, newService]);
//     setShowAddModal(false);
//     resetForm();
//   };

//   const handleEditService = (e: React.FormEvent) => {
//     e.preventDefault();
//     const updatedServices = services.map(service =>
//       service.id === selectedService.id
//         ? {
//             ...service,
//             name: formData.name,
//             description: formData.description,
//             price: parseInt(formData.price),
//             category: formData.category,
//             serviceProviderName: formData.serviceProviderName,
//             phoneNumber: formData.phoneNumber
//           }
//         : service
//     );

//     setServices(updatedServices);
//     setShowEditModal(false);
//     setSelectedService(null);
//     resetForm();
//   };

//   const handleDeleteService = (serviceId: string) => {
//     if (confirm('Are you sure you want to delete this service?')) {
//       setServices(services.filter(service => service.id !== serviceId));
//     }
//   };

//   const openEditModal = (service: any) => {
//     setSelectedService(service);
//     setFormData({
//       name: service.name,
//       description: service.description,
//       price: service.price.toString(),
//       category: service.category,
//       serviceProviderName: service.serviceProviderName || '',
//       phoneNumber: service.phoneNumber || ''
//     });
//     setShowEditModal(true);
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const categories = ['Food & Beverages', 'Photography', 'Decoration', 'Entertainment', 'Transportation', 'Other'];

//   const ServiceForm = ({ onSubmit, title }: { onSubmit: (e: React.FormEvent) => void; title: string }) => (
//     <form onSubmit={onSubmit} className="space-y-6">
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Service Name</label>
//         <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
//         <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required>
//           <option value="">Select a category</option>
//           {categories.map(category => (
//             <option key={category} value={category}>{category}</option>
//           ))}
//         </select>
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Price (LKR)</label>
//         <input type="number" name="price" value={formData.price} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
//         <textarea name="description" value={formData.description} onChange={handleInputChange} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Service Provider Name</label>
//         <input type="text" name="serviceProviderName" value={formData.serviceProviderName} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//         <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
//       </div>

//       <div className="flex space-x-3">
//         <button type="button" onClick={() => { setShowAddModal(false); setShowEditModal(false); resetForm(); }} className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-md">
//           Cancel
//         </button>
//         <button type="submit" className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md">
//           {title}
//         </button>
//       </div>
//     </form>
//   );

//   const groupedServices = services.reduce((acc, service) => {
//     if (!acc[service.category]) acc[service.category] = [];
//     acc[service.category].push(service);
//     return acc;
//   }, {} as Record<string, typeof services>);

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-2xl font-bold text-gray-900">Service Management</h1>
//               <p className="text-gray-600 mt-1">Manage additional services offered with hall bookings</p>
//             </div>
//             <button onClick={() => setShowAddModal(true)} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md">
//               <Plus className="h-4 w-4 mr-2" />
//               Add New Service
//             </button>
//           </div>
//         </div>

//         {Object.keys(groupedServices).length > 0 ? (
//           <div className="space-y-8">
//             {Object.entries(groupedServices).map(([category, categoryServices]) => (
//               <div key={category} className="bg-white rounded-xl shadow-lg p-6">
//                 <h2 className="text-xl font-bold text-gray-900 mb-4">{category}</h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                   {categoryServices.map((service) => (
//                     <div key={service.id} className="border border-gray-200 rounded-lg p-4 hover:border-gray-300">
//                       <h3 className="font-medium text-gray-900 mb-1">{service.name}</h3>
//                       <p className="text-sm text-gray-600 mb-1">{service.description}</p>
//                       <p className="text-sm text-gray-700 mb-1 flex items-center"><User className="h-4 w-4 mr-1" /> {service.serviceProviderName}</p>
//                       <p className="text-sm text-gray-700 mb-2 flex items-center"><PhoneCall className="h-4 w-4 mr-1" /> {service.phoneNumber}</p>
//                       <div className="flex items-center text-green-600 mb-2">
//                         <DollarSign className="h-4 w-4 mr-1" />
//                         <span className="font-bold">LKR{service.price.toLocaleString()}</span>
//                       </div>
//                       <div className="flex space-x-2">
//                         <button onClick={() => openEditModal(service)} className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-100 text-blue-700 rounded-md">
//                           <Edit className="h-4 w-4 mr-1" />
//                           Edit
//                         </button>
//                         <button onClick={() => handleDeleteService(service.id)} className="flex-1 flex items-center justify-center px-3 py-2 bg-red-100 text-red-700 rounded-md">
//                           <Trash2 className="h-4 w-4 mr-1" />
//                           Delete
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="bg-white rounded-xl shadow-lg p-12 text-center">
//             <Plus className="h-16 w-16 text-gray-400 mx-auto mb-4" />
//             <h3 className="text-xl font-medium text-gray-900 mb-2">No services added yet</h3>
//             <p className="text-gray-600 mb-6">Start by adding services that customers can book along with halls</p>
//             <button onClick={() => setShowAddModal(true)} className="bg-blue-600 text-white px-6 py-3 rounded-md">
//               Add Your First Service
//             </button>
//           </div>
//         )}

//         <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Service" size="md">
//           <ServiceForm onSubmit={handleAddService} title="Add Service" />
//         </Modal>

//         <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Service" size="md">
//           <ServiceForm onSubmit={handleEditService} title="Update Service" />
//         </Modal>
//       </div>
//     </div>
//   );
// };

// export default AdminServices;

// src/components/Admin/AdminServices.tsx
// import React, { useState, ChangeEvent, FormEvent } from 'react';
// import { Plus, Edit, Trash2, DollarSign, PhoneCall, User } from 'lucide-react';
// import Modal from '../../components/UI/Modal';
// import ServiceForm from '../ServiceForm';
// import { mockServices } from '../../data/mockData';

// interface Service {
//   id: string;
//   name: string;
//   description: string;
//   price: number;
//   category: string;
//   serviceProviderName: string;
//   phoneNumber: string;
//   ownerId: number | null;
// }

// interface FormData {
//   name: string;
//   description: string;
//   price: string; // string here because form input is string
//   category: string;
//   serviceProviderUsername: string; // input field for checking username
//   ownerId: number | null;
//   phoneNumber: string;
// }

// const AdminServices: React.FC = () => {
//   const [services, setServices] = useState<Service[]>(mockServices);
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [selectedService, setSelectedService] = useState<Service | null>(null);

//   const [formData, setFormData] = useState<FormData>({
//     name: '',
//     description: '',
//     price: '',
//     category: '',
//     serviceProviderUsername: '',
//     ownerId: null,
//     phoneNumber: '',
//   });

//   const resetForm = () => {
//     setFormData({
//       name: '',
//       description: '',
//       price: '',
//       category: '',
//       serviceProviderUsername: '',
//       ownerId: null,
//       phoneNumber: '',
//     });
//     setSelectedService(null);
//   };

//   const handleInputChange = (
//     e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleAddService = (e: FormEvent) => {
//     e.preventDefault();

//     const newService: Service = {
//       id: Date.now().toString(),
//       name: formData.name,
//       description: formData.description,
//       price: parseFloat(formData.price),
//       category: formData.category,
//       serviceProviderName: formData.serviceProviderUsername,
//       phoneNumber: formData.phoneNumber,
//       ownerId: formData.ownerId,
//     };

//     setServices([...services, newService]);
//     setShowAddModal(false);
//     resetForm();
//   };

//   const openEditModal = (service: Service) => {
//     setSelectedService(service);
//     setFormData({
//       name: service.name,
//       description: service.description,
//       price: service.price.toString(),
//       category: service.category,
//       serviceProviderUsername: service.serviceProviderName,
//       ownerId: service.ownerId,
//       phoneNumber: service.phoneNumber,
//     });
//     setShowEditModal(true);
//   };

//   const handleEditService = (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedService) return;

//     setServices(
//       services.map(s =>
//         s.id === selectedService.id
//           ? {
//               ...s,
//               name: formData.name,
//               description: formData.description,
//               price: parseFloat(formData.price),
//               category: formData.category,
//               serviceProviderName: formData.serviceProviderUsername,
//               phoneNumber: formData.phoneNumber,
//               ownerId: formData.ownerId,
//             }
//           : s
//       )
//     );

//     setShowEditModal(false);
//     resetForm();
//   };

//   const handleDeleteService = (serviceId: string) => {
//     if (confirm('Are you sure you want to delete this service?')) {
//       setServices(services.filter(s => s.id !== serviceId));
//     }
//   };

//   const groupedServices = services.reduce((acc: Record<string, Service[]>, service) => {
//     if (!acc[service.category]) acc[service.category] = [];
//     acc[service.category].push(service);
//     return acc;
//   }, {});

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="bg-white rounded-xl shadow-lg p-6 mb-6 flex items-center justify-between">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Service Management</h1>
//             <p className="text-gray-600 mt-1">Manage services offered with hall bookings</p>
//           </div>
//           <button
//             onClick={() => setShowAddModal(true)}
//             className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md"
//           >
//             <Plus className="h-4 w-4 mr-2" /> Add New Service
//           </button>
//         </div>

//         {/* Service List */}
//         {Object.keys(groupedServices).length > 0 ? (
//           Object.entries(groupedServices).map(([category, categoryServices]) => (
//             <div key={category} className="bg-white rounded-xl shadow-lg p-6 mb-6">
//               <h2 className="text-xl font-bold text-gray-900 mb-4">{category}</h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                 {categoryServices.map(service => (
//                   <div key={service.id} className="border border-gray-200 rounded-lg p-4 hover:border-gray-300">
//                     <h3 className="font-medium text-gray-900 mb-1">{service.name}</h3>
//                     <p className="text-sm text-gray-600 mb-1">{service.description}</p>
//                     <p className="text-sm text-gray-700 mb-1 flex items-center">
//                       <User className="h-4 w-4 mr-1" /> {service.serviceProviderName}
//                     </p>
//                     <p className="text-sm text-gray-700 mb-2 flex items-center">
//                       <PhoneCall className="h-4 w-4 mr-1" /> {service.phoneNumber}
//                     </p>
//                     <div className="flex items-center text-green-600 mb-2">
//                       <DollarSign className="h-4 w-4 mr-1" />
//                       <span className="font-bold">LKR{service.price.toLocaleString()}</span>
//                     </div>
//                     <div className="flex space-x-2">
//                       <button
//                         onClick={() => openEditModal(service)}
//                         className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-100 text-blue-700 rounded-md"
//                       >
//                         <Edit className="h-4 w-4 mr-1" /> Edit
//                       </button>
//                       <button
//                         onClick={() => handleDeleteService(service.id)}
//                         className="flex-1 flex items-center justify-center px-3 py-2 bg-red-100 text-red-700 rounded-md"
//                       >
//                         <Trash2 className="h-4 w-4 mr-1" /> Delete
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))
//         ) : (
//           <div className="bg-white rounded-xl shadow-lg p-12 text-center">
//             <Plus className="h-16 w-16 text-gray-400 mx-auto mb-4" />
//             <h3 className="text-xl font-medium text-gray-900 mb-2">No services added yet</h3>
//             <p className="text-gray-600 mb-6">Start by adding services that customers can book along with halls</p>
//             <button
//               onClick={() => setShowAddModal(true)}
//               className="bg-blue-600 text-white px-6 py-3 rounded-md"
//             >
//               Add Your First Service
//             </button>
//           </div>
//         )}

//         {/* Modals */}
//         <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Service" size="md">
//           <ServiceForm
//             formData={formData}
//             onChange={handleInputChange}
//             onSubmit={handleAddService}
//             title="Add Service"
//             onCancel={() => {
//               setShowAddModal(false);
//               resetForm();
//             }}
//           />
//         </Modal>

//         <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Service" size="md">
//           <ServiceForm
//             formData={formData}
//             onChange={handleInputChange}
//             onSubmit={handleEditService}
//             title="Update Service"
//             onCancel={() => {
//               setShowEditModal(false);
//               resetForm();
//             }}
//           />
//         </Modal>
//       </div>
//     </div>
//   );
// };

// export default AdminServices;


// $$$$$$$$$$$$$$$$$$$$$$$$$$$$ Part 0003
// src/pages/admin/AdminServices.tsx
// src/pages/admin/AdminServices.tsx
import React, { useEffect, useState, ChangeEvent, FormEvent } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, DollarSign, PhoneCall, User } from 'lucide-react';
import Modal from '../../components/UI/Modal';
import ServiceForm from '../ServiceForm';
import { useAuth } from '../../contexts/AuthContext';

interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  ownerId: number | null;
  serviceProviderName?: string;
  phoneNumber?: string;
  serviceProviderUsername: string;
  images?: string;
}

interface FormData {
  name: string;
  description: string;
  price: string;
  category: string;
  serviceProviderUsername: string;
  ownerId: number | null;
  phoneNumber: string;
  images?: string;
}

const AdminServices: React.FC = () => {
  const { user } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    description: '',
    price: '',
    category: '',
    serviceProviderUsername: '',
    ownerId: null,
    phoneNumber: '',
    images: '',
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  // Toast auto-hide
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToastMessage(message);
    setToastType(type);
  };

  const categories = [
    'Food_and_Beverages',
    'Photography',
    'Decoration',
    'Entertainment',
    'Transportation',
    'Other',
  ];

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      serviceProviderUsername: '',
      ownerId: null,
      phoneNumber: '',
      images: '',
    });
    setSelectedService(null);
  };

  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await axios.get<Service[]>('http://localhost:8085/api/services');

      const servicesWithUsers = await Promise.all(
        res.data.map(async (service) => {
          if (!service.ownerId) {
            return {
              ...service,
              serviceProviderUsername: '',
              serviceProviderName: 'N/A',
              phoneNumber: 'N/A',
            };
          }
          try {
            const userRes = await axios.get(`http://localhost:8085/api/users/${service.ownerId}`);
            const userData = userRes.data.data;
            return {
              ...service,
              serviceProviderUsername: userData.username || '',
              serviceProviderName: `${userData.firstname} ${userData.lastname}`,
              phoneNumber: userData.phone,
            };
          } catch {
            return {
              ...service,
              serviceProviderUsername: '',
              serviceProviderName: 'N/A',
              phoneNumber: 'N/A',
            };
          }
        })
      );

      setServices(servicesWithUsers);
    } catch (error) {
      console.error(error);
      showToast('❌ Failed to fetch services', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const extractImageName = (url?: string) => {
    if (!url) return '';
    return url.split('/').pop() || '';
  };

  const openEditModal = (service: Service) => {
    setSelectedService(service);
    setFormData({
      name: service.name,
      description: service.description,
      price: service.price.toString(),
      category: service.category,
      serviceProviderUsername: service.serviceProviderUsername || '',
      ownerId: service.ownerId,
      phoneNumber: service.phoneNumber || '',
      images: extractImageName(service.images),
    });
    setShowEditModal(true);
  };

  const handleAddService = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const payload = { ...formData, price: parseFloat(formData.price) };
      await axios.post('http://localhost:8085/api/services', payload);
      showToast('✅ Successfully Added Service', 'success');
      setTimeout(() => {
        setShowAddModal(false);
        resetForm();
        fetchServices();
      }, 200);
    } catch (error) {
      console.error(error);
      showToast('❌ Failed to add service', 'error');
    }
  };

  const handleEditService = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;
    try {
      const payload = { ...formData, price: parseFloat(formData.price) };
      await axios.put(`http://localhost:8085/api/services/${selectedService.id}`, payload);
      showToast('✅ Successfully Updated Service', 'success');
      setTimeout(() => {
        setShowEditModal(false);
        resetForm();
        fetchServices();
      }, 200);
    } catch (error) {
      console.error(error);
      showToast('❌ Failed to update service', 'error');
    }
  };

  const handleDeleteService = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      await axios.delete(`http://localhost:8085/api/services/${id}`);
      showToast('✅ Successfully Deleted Service', 'success');
      fetchServices();
    } catch (error) {
      console.error(error);
      showToast('❌ Failed to delete service', 'error');
    }
  };

  const groupedServices = services.reduce((acc: Record<string, Service[]>, service) => {
    if (!acc[service.category]) acc[service.category] = [];
    acc[service.category].push(service);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Service Management</h1>
            <p className="text-gray-600 mt-1">Manage services offered with hall bookings</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md"
          >
            <Plus className="h-4 w-4 mr-2" /> Add New Service
          </button>
        </div>

        {/* Toast */}
        {toastMessage && (
          <div
            className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded shadow-lg text-white ${
              toastType === 'success' ? 'bg-green-600' : 'bg-red-600'
            }`}
          >
            {toastMessage}
          </div>
        )}

        {/* Service List */}
        {Object.keys(groupedServices).length > 0 ? (
          Object.entries(groupedServices).map(([category, categoryServices]) => (
            <div key={category} className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categoryServices.map((service) => (
                  <div
                    key={service.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-gray-300"
                  >
                    <h3 className="font-medium text-gray-900 mb-1">{service.name}</h3>
                    <p className="text-sm text-gray-600 mb-1">{service.description}</p>
                    <p className="text-sm text-gray-700 mb-1 flex items-center">
                      <User className="h-4 w-4 mr-1" /> {service.serviceProviderName || 'N/A'}
                    </p>
                    <p className="text-sm text-gray-700 mb-2 flex items-center">
                      <PhoneCall className="h-4 w-4 mr-1" /> {service.phoneNumber || 'N/A'}
                    </p>
                    <div className="flex items-center text-green-600 mb-2">
                      <DollarSign className="h-4 w-4 mr-1" />
                      <span className="font-bold">LKR{service.price.toLocaleString()}</span>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => openEditModal(service)}
                        className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-100 text-blue-700 rounded-md"
                      >
                        <Edit className="h-4 w-4 mr-1" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteService(service.id)}
                        className="flex-1 flex items-center justify-center px-3 py-2 bg-red-100 text-red-700 rounded-md"
                      >
                        <Trash2 className="h-4 w-4 mr-1" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <Plus className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No services added yet</h3>
            <p className="text-gray-600 mb-6">
              Start by adding services that customers can book along with halls
            </p>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-md"
            >
              Add Your First Service
            </button>
          </div>
        )}

        {/* Add/Edit Modals */}
        <Modal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          title="Add New Service"
          size="md"
        >
          <ServiceForm
            formData={{ ...formData, ownerId: formData.ownerId ?? null }}
            onChange={handleInputChange}
            onSubmit={handleAddService}
            title="Add Service"
            onCancel={() => {
              setShowAddModal(false);
              resetForm();
            }}
          />
        </Modal>

        <Modal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          title="Edit Service"
          size="md"
        >
          <ServiceForm
            formData={{ ...formData, ownerId: formData.ownerId ?? null }}
            onChange={handleInputChange}
            onSubmit={handleEditService}
            title="Update Service"
            onCancel={() => {
              setShowEditModal(false);
              resetForm();
            }}
          />
        </Modal>
      </div>
    </div>
  );
};

export default AdminServices;
