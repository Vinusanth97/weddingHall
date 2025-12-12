// // // src/pages/provider/ServiceProviderServices.tsx
// // import React, { useEffect, useState } from 'react';
// // import axios from 'axios';
// // import { Plus, Edit, Trash2 } from 'lucide-react';
// // import Modal from '../../components/UI/Modal';
// // import { useAuth } from '../../contexts/AuthContext';

// // interface Service {
// //   id: number;
// //   ownerId: number;
// //   name: string;
// //   category: string;
// //   description: string;
// //   price: number;
// //   images: string;
// // }

// // const categories = ['Food & Beverages', 'Photography', 'Decoration', 'Entertainment', 'Transportation', 'Other'];

// // const ServiceProviderServices: React.FC = () => {
// //   const { user } = useAuth();
// //   const [services, setServices] = useState<Service[]>([]);
// //   const [loading, setLoading] = useState(false);
// //   const [showModal, setShowModal] = useState(false);
// //   const [formData, setFormData] = useState<Omit<Service, 'id' | 'ownerId'>>({
// //     name: '',
// //     category: '',
// //     description: '',
// //     price: 0,
// //     images: ''
// //   });
// //   const [editingServiceId, setEditingServiceId] = useState<number | null>(null);
// //   const [message, setMessage] = useState<string | null>(null);

// //   // Fetch services for the logged-in Service Provider
// //   const fetchServices = async () => {
// //     if (!user) return;
// //     try {
// //       setLoading(true);
// //       const res = await axios.get(`http://localhost:8085/api/services?ownerId=${user.id}`);
// //       setServices(res.data);
// //     } catch (error) {
// //       console.error(error);
// //       setMessage('Failed to fetch services');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchServices();
// //   }, [user]);

// //   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
// //     const { name, value } = e.target;
// //     setFormData({ ...formData, [name]: name === 'price' ? parseFloat(value) : value });
// //   };

// //   const handleEdit = (service: Service) => {
// //     setFormData({
// //       name: service.name,
// //       category: service.category,
// //       description: service.description,
// //       price: service.price,
// //       images: service.images
// //     });
// //     setEditingServiceId(service.id);
// //     setShowModal(true);
// //   };

// //   const handleDelete = async (id: number) => {
// //     if (!window.confirm('Are you sure you want to delete this service?')) return;
// //     try {
// //       await axios.delete(`http://localhost:8085/api/services/${id}`);
// //       setMessage('Service deleted successfully');
// //       fetchServices();
// //     } catch (error) {
// //       console.error(error);
// //       setMessage('Failed to delete service');
// //     }
// //   };

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     if (!user) return;

// //     try {
// //       if (editingServiceId) {
// //         // Update
// //         await axios.put(`http://localhost:8085/api/services/${editingServiceId}`, {
// //           ownerId: user.id,
// //           ...formData
// //         });
// //         setMessage('Service updated successfully');
// //       } else {
// //         // Create
// //         await axios.post(`http://localhost:8085/api/services`, {
// //           ownerId: user.id,
// //           ...formData
// //         });
// //         setMessage('Service created successfully');
// //       }
// //       setShowModal(false);
// //       setEditingServiceId(null);
// //       setFormData({ name: '', category: '', description: '', price: 0, images: '' });
// //       fetchServices();
// //     } catch (error) {
// //       console.error(error);
// //       setMessage('Failed to save service');
// //     }
// //   };

// //   return (
// //     <div className="p-6">
// //       <div className="flex justify-between items-center mb-6">
// //         <h1 className="text-2xl font-bold">Manage Your Services</h1>
// //         <button
// //           onClick={() => setShowModal(true)}
// //           className="flex items-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
// //         >
// //           <Plus className="mr-2" /> Add Service
// //         </button>
// //       </div>

// //          {message && (
// //       <div
// //         className={`fixed top-5 left-1/2 transform -translate-x-1/2 
// //                     px-6 py-3 rounded-lg shadow-lg z-50 text-white font-medium
// //                     ${message.includes("Failed") ? "bg-red-600" : "bg-green-600"}`}
// //       >
// //         {message}
// //       </div>
// //     )}  


// //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //         {services.map(service => (
// //           <div key={service.id} className="bg-white p-4 rounded-lg shadow-md">
// //             <h3 className="font-bold text-lg">{service.name}</h3>
// //             <p className="text-sm text-gray-600">{service.category}</p>
// //             <p className="text-gray-700 mt-2">{service.description}</p>
// //             <p className="mt-2 font-medium">Price: LKR {service.price}</p>
// //             <div className="flex space-x-2 mt-4">
// //               <button
// //                 onClick={() => handleEdit(service)}
// //                 className="flex items-center bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500 text-white"
// //               >
// //                 <Edit className="mr-1" /> Edit
// //               </button>
// //               <button
// //                 onClick={() => handleDelete(service.id)}
// //                 className="flex items-center bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-white"
// //               >
// //                 <Trash2 className="mr-1" /> Delete
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Modal for Add/Edit */}
// //                 {showModal && (
// //             <Modal
// //                 isOpen={showModal}      // required boolean
// //                 title={editingServiceId ? "Edit Service" : "Add Service"} // optional title
// //                 onClose={() => {
// //                 setShowModal(false);
// //                 setEditingServiceId(null);
// //                 }}
// //             >
// //                 {/* Modal content */}
// //                 <form onSubmit={handleSubmit} className="space-y-4">
// //                 ...
// //                 </form>
// //             </Modal>
// //             )}

// //     </div>
// //   );
// // };

// // export default ServiceProviderServices;
// // $$$$$$$$$$$$$$$$$$$$$$$$$$STEP002
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { Plus, Edit, Trash2 } from 'lucide-react';
// import Modal from '../../components/UI/Modal';
// import { useAuth } from '../../contexts/AuthContext';

// interface Service {
//   id: number;
//   ownerId: number;
//   name: string;
//   category: string;
//   description: string;
//   price: number;
//   images: string;
// }

// const categories = [
//   'Food & Beverages',
//   'Photography',
//   'Decoration',
//   'Entertainment',
//   'Transportation',
//   'Other'
// ];

// const ServiceProviderServices: React.FC = () => {
//   const { user } = useAuth();
//   const [services, setServices] = useState<Service[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [formData, setFormData] = useState<Omit<Service, 'id' | 'ownerId'>>({
//     name: '',
//     category: '',
//     description: '',
//     price: 0,
//     images: ''
//   });
//   const [editingServiceId, setEditingServiceId] = useState<number | null>(null);
//   const [message, setMessage] = useState<string | null>(null);

//   // Auto-hide toast after 3 seconds
//   useEffect(() => {
//     if (message) {
//       const timer = setTimeout(() => setMessage(null), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [message]);

//   // Fetch services for the logged-in Service Provider
//   const fetchServices = async () => {
//     if (!user) return;
//     try {
//       setLoading(true);
//       const res = await axios.get(
//         `http://localhost:8085/api/services?ownerId=${user.id}`
//       );
//       setServices(res.data);
//     } catch (error) {
//       console.error(error);
//       setMessage('Failed to fetch services');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchServices();
//   }, [user]);

//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
//     >
//   ) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: name === 'price' ? parseFloat(value) : value
//     });
//   };

//   const handleEdit = (service: Service) => {
//     setFormData({
//       name: service.name,
//       category: service.category,
//       description: service.description,
//       price: service.price,
//       images: service.images
//     });
//     setEditingServiceId(service.id);
//     setShowModal(true);
//   };

//   const handleDelete = async (id: number) => {
//     if (!window.confirm('Are you sure you want to delete this service?')) return;
//     try {
//       await axios.delete(`http://localhost:8085/api/services/${id}`);
//       setMessage('Service deleted successfully');
//       fetchServices();
//     } catch (error) {
//       console.error(error);
//       setMessage('Failed to delete service');
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!user) return;

//     try {
//       if (editingServiceId) {
//         await axios.put(
//           `http://localhost:8085/api/services/${editingServiceId}`,
//           {
//             ownerId: user.id,
//             ...formData
//           }
//         );
//         setMessage('Service updated successfully');
//       } else {
//         await axios.post(`http://localhost:8085/api/services`, {
//           ownerId: user.id,
//           ...formData
//         });
//         setMessage('Service created successfully');
//       }
//       setShowModal(false);
//       setEditingServiceId(null);
//       setFormData({
//         name: '',
//         category: '',
//         description: '',
//         price: 0,
//         images: ''
//       });
//       fetchServices();
//     } catch (error) {
//       console.error(error);
//       setMessage('Failed to save service');
//     }
//   };

//   return (
//     <div className="p-6 relative">
//       {/* ✅ Top-Center Toast */}
//       {message && (
//         <div
//           className={`fixed top-5 left-1/2 transform -translate-x-1/2
//                       px-6 py-3 rounded-lg shadow-lg z-[1000] text-white font-medium
//                       transition-all duration-500
//                       ${message.includes('Failed') ? 'bg-red-600' : 'bg-green-600'}`}
//         >
//           {message}
//         </div>
//       )}

//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold">Manage Your Services</h1>
//         <button
//           onClick={() => setShowModal(true)}
//           className="flex items-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           <Plus className="mr-2" /> Add Service
//         </button>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {services.map((service) => (
//           <div key={service.id} className="bg-white p-4 rounded-lg shadow-md">
//             <h3 className="font-bold text-lg">{service.name}</h3>
//             <p className="text-sm text-gray-600">{service.category}</p>
//             <p className="text-gray-700 mt-2">{service.description}</p>
//             <p className="mt-2 font-medium">Price: LKR {service.price}</p>
//             <div className="flex space-x-2 mt-4">
//               <button
//                 onClick={() => handleEdit(service)}
//                 className="flex items-center bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500 text-white"
//               >
//                 <Edit className="mr-1" /> Edit
//               </button>
//               <button
//                 onClick={() => handleDelete(service.id)}
//                 className="flex items-center bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-white"
//               >
//                 <Trash2 className="mr-1" /> Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Modal for Add/Edit */}
//       {showModal && (
//         <Modal
//           isOpen={showModal}
//           title={editingServiceId ? 'Edit Service' : 'Add Service'}
//           onClose={() => {
//             setShowModal(false);
//             setEditingServiceId(null);
//           }}
//         >
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <label className="block font-medium">Name</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block font-medium">Category</label>
//               <select
//                 name="category"
//                 value={formData.category}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//                 required
//               >
//                 <option value="">Select Category</option>
//                 {categories.map((cat) => (
//                   <option key={cat} value={cat}>
//                     {cat}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="block font-medium">Description</label>
//               <textarea
//                 name="description"
//                 value={formData.description}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block font-medium">Price</label>
//               <input
//                 type="number"
//                 name="price"
//                 value={formData.price}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block font-medium">Image URL</label>
//               <input
//                 type="text"
//                 name="images"
//                 value={formData.images}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div className="flex justify-end space-x-2">
//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowModal(false);
//                   setEditingServiceId(null);
//                 }}
//                 className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//               >
//                 {editingServiceId ? 'Update Service' : 'Add Service'}
//               </button>
//             </div>
//           </form>
//         </Modal>
//       )}
//     </div>
//   );
// };

// export default ServiceProviderServices;
