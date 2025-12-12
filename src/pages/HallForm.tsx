// src/components/Admin/HallForm.tsx
import React, { ChangeEvent } from 'react';
import { Trash2 } from 'lucide-react';

export interface HallFormData {
  name: string;
  location: string;
  capacity: string;
  price_per_day: string;
  description: string;
  images: string;  // ✅ single string
}

interface HallFormProps {
  formData: HallFormData;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onArrayChange: (index: number, value: string) => void;
  addArrayField: () => void;
  removeArrayField: (index: number) => void;
  onSubmit: (e: React.FormEvent) => void;
  title: string;
  firstInputRef?: React.RefObject<HTMLInputElement>;
  onCancel: () => void;
}

const HallForm: React.FC<HallFormProps> = ({
  formData,
  onChange,
  onArrayChange,
  addArrayField,
  removeArrayField,
  onSubmit,
  title,
  firstInputRef,
  onCancel
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="hall-name" className="block text-sm font-medium text-gray-700 mb-1">
            Hall Name
          </label>
          <input
            id="hall-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={onChange}
            ref={firstInputRef}
            placeholder="Enter hall name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="hall-location" className="block text-sm font-medium text-gray-700 mb-1">
            Location
          </label>
          <input
            id="hall-location"
            type="text"
            name="location"
            value={formData.location}
            onChange={onChange}
            placeholder="Enter location"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="hall-capacity" className="block text-sm font-medium text-gray-700 mb-1">
            Capacity
          </label>
          <input
            id="hall-capacity"
            type="number"
            name="capacity"
            value={formData.capacity}
            onChange={onChange}
            placeholder="Enter capacity"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="hall-price" className="block text-sm font-medium text-gray-700 mb-1">
            Price per Day
          </label>
          <input
            id="hall-price"
            type="number"
            name="price_per_day"
            value={formData.price_per_day}
            onChange={onChange}
            step="0.01"
            placeholder="Enter price per day"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="hall-description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="hall-description"
          name="description"
          value={formData.description}
          onChange={onChange}
          rows={3}
          placeholder="Enter hall description"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          required
        />
      </div>

     <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Image URL
  </label>
<input
  type="text" // changed from 'url' to 'text'
  name="images" // matches your HallFormData.images
  value={formData.images} // single string for image filename
  onChange={onChange} // same onChange as other inputs
  placeholder="Enter image filename, e.g. Mahiladithivu_palace.jpg"
  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
  required
/>

</div>


      <div className="flex space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
        >
          {title}
        </button>
      </div>
    </form>
  );
};

export default HallForm;
