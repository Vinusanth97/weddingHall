// // src/components/Admin/ServiceForm.tsx
// import React, { ChangeEvent } from 'react';

// interface ServiceFormProps {
//   formData: {
//     name: string;
//     description: string;
//     price: string;
//     category: string;
//     serviceProviderName: string;
//     phoneNumber: string;
//     images: string; // single string for image filename
//   };
//   onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
//   onSubmit: (e: React.FormEvent) => void;
//   title: string;
//   onCancel: () => void;
// }

// const categories = ['Food & Beverages', 'Photography', 'Decoration', 'Entertainment', 'Transportation', 'Other'];

// const ServiceForm: React.FC<ServiceFormProps> = ({ formData, onChange, onSubmit, title, onCancel }) => {
//   return (
//     <form onSubmit={onSubmit} className="space-y-6">
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Service Name</label>
//         <input
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={onChange}
//           placeholder="Enter Service Name"
//           className="w-full px-3 py-2 border border-gray-300 rounded-md"
//           required
//         />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
//         <select
//           name="category"
//           value={formData.category}
//           onChange={onChange}
//           className="w-full px-3 py-2 border border-gray-300 rounded-md"
//           required
//         >
//           <option value="">Select a category</option>
//           {categories.map(category => (
//             <option key={category} value={category}>{category}</option>
//           ))}
//         </select>
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Price (LKR)</label>
//         <input
//           type="number"
//           name="price"
//           value={formData.price}
//           onChange={onChange}
//           placeholder="Enter Price"
//           className="w-full px-3 py-2 border border-gray-300 rounded-md"
//           required
//         />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
//         <textarea
//           name="description"
//           value={formData.description}
//           onChange={onChange}
//            placeholder="Enter Description"
//           rows={3}
//           className="w-full px-3 py-2 border border-gray-300 rounded-md"
//           required
//         />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Service Provider UserName</label>
//         <input
//           type="text"
//           name="serviceProviderName"
//           value={formData.serviceProviderName}
//           onChange={onChange}
//           placeholder="Enter Service Provider UserName"
//           className="w-full px-3 py-2 border border-gray-300 rounded-md"
//           required
//         />
//       </div>
//       <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Image URL
//                 </label>
//                 <input
//                 type="text" // changed from 'url' to 'text'
//                 name="images" // matches your HallFormData.images
//                 value={formData.images} // single string for image filename
//                 onChange={onChange} // same onChange as other inputs
//                 placeholder="Enter image filename, e.g. foodService.jpg"
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 required
//                 />

//                 </div>
//       {/* <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//         <input
//           type="text"
//           name="phoneNumber"
//           value={formData.phoneNumber}
//           onChange={onChange}
//           className="w-full px-3 py-2 border border-gray-300 rounded-md"
//           required
//         />
//       </div> */}

//       <div className="flex space-x-3">
//         <button
//           type="button"
//           onClick={onCancel}
//           className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200"
//         >
//           Cancel
//         </button>
//         <button
//           type="submit"
//           className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
//         >
//           {title}
//         </button>
//       </div>
//     </form>
//   );
// };

// export default ServiceForm;
import React, { ChangeEvent, FormEvent, useState } from 'react';

interface ServiceFormProps {
  formData: {
    serviceProviderUsername: string;
    ownerId: number | null;
    name: string;
    category: string;
    description: string;
    price: string;
    images?: string;
  };
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  title: string;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void; // <-- use parent's handler
  onCancel: () => void;
}

const ServiceForm: React.FC<ServiceFormProps> = ({ formData, onChange, title, onSubmit, onCancel }) => {
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const categories = [
    'Food_and_Beverages',
    'Photography',
    'Decoration',
    'Entertainment',
    'Transportation',
    'Other',
  ];

  const handleCheckUser = async () => {
    if (!formData.serviceProviderUsername.trim()) {
      setMessage('⚠️ Please enter a Service Provider Username.');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`http://localhost:8085/api/users/username/${formData.serviceProviderUsername}`);
      const user = await res.json();
      if (user && user.role === 'SERVICE_PROVIDER') {
        onChange({ target: { name: 'ownerId', value: user.id } } as any);
        setMessage(`✅ User found! Assigned ownerId = ${user.id}`);
      } else {
        setMessage('❌ User is not a Service Provider.');
      }
    } catch (err) {
      console.error(err);
      setMessage('❌ User not found.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">{title}</h2>

      {message && <div className="mb-4 text-sm text-center">{message}</div>}

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="flex space-x-2">
          <input
            type="text"
            name="serviceProviderUsername"
            placeholder="Service Provider Username"
            value={formData.serviceProviderUsername}
            onChange={onChange}
            className="border p-2 rounded w-full"
          />
          <button
            type="button"
            onClick={handleCheckUser}
            disabled={loading}
            className="bg-gray-600 text-white px-3 py-2 rounded hover:bg-gray-700"
          >
            {loading ? 'Checking...' : 'Check'}
          </button>
        </div>

        <input
          type="text"
          name="name"
          placeholder="Service Name"
          value={formData.name}
          onChange={onChange}
          required
          className="border p-2 rounded w-full"
        />

        <select
          name="category"
          value={formData.category}
          onChange={onChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="">Select a category</option>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <textarea
          name="description"
          placeholder="Service Description"
          value={formData.description}
          onChange={onChange}
          required
          className="border p-2 rounded w-full"
        />

        <input
          type="number"
          step="0.01"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={onChange}
          required
          className="border p-2 rounded w-full"
        />

        <input
          type="text"
          name="images"
          placeholder="Images (comma separated)"
          value={formData.images || ''}
          onChange={onChange}
          className="border p-2 rounded w-full"
        />

        <div className="flex space-x-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Save
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ServiceForm;
