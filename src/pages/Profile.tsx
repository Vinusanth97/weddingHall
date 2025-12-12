// import React, { useState } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { useLanguage } from '../contexts/LanguageContext';
// import { User, Mail, Phone, MapPin, Settings, Save } from 'lucide-react';

// const Profile: React.FC = () => {
//   const { user, updateProfile } = useAuth();
//   const { t } = useLanguage();
//   const [editing, setEditing] = useState(false);

//   const [formData, setFormData] = useState({
//     username: user?.username || '',
//     email: user?.email || '',
//     phone: user?.phone || '',
//     address: user?.address || '',
//     language_preference: user?.language_preference || 'en',
//     role: user?.role || 'user'
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     updateProfile(formData); // calls backend
//     setEditing(false);
//   };

//   if (!user) return null;

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//           {/* Header */}
//           <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8">
//             <div className="flex items-center">
//               <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
//                 <User className="h-10 w-10 text-blue-600" />
//               </div>
//               <div className="ml-6">
//                 <h1 className="text-2xl font-bold text-white">{user.username}</h1>
//                 <p className="text-blue-100">{user.email}</p>
//                 <span className="inline-block bg-blue-500 text-white text-xs px-2 py-1 rounded-full mt-2">
//                   {user.role=== 'ADMIN' ? 'Administrator' : 'User'}
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Content */}
//           <div className="p-6">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-xl font-bold text-gray-900">Profile Information</h2>
//               <button
//                 onClick={() => setEditing(!editing)}
//                 className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//               >
//                 <Settings className="h-4 w-4 mr-2" />
//                 {editing ? 'Cancel' : 'Edit Profile'}
//               </button>
//             </div>

//             {editing ? (
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   {/* Username */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
//                     <input
//                       type="text"
//                       name="username"
//                       value={formData.username}
//                       onChange={handleChange}
//                       className="w-full px-4 py-3 border border-gray-300 rounded-md"
//                     />
//                   </div>

//                   {/* Email */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       className="w-full px-4 py-3 border border-gray-300 rounded-md"
//                     />
//                   </div>

//                   {/* Phone */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
//                     <input
//                       type="tel"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       className="w-full px-4 py-3 border border-gray-300 rounded-md"
//                     />
//                   </div>

//                   {/* Language */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
//                     <select
//                       name="language_preference"
//                       value={formData.language_preference}
//                       onChange={handleChange}
//                       className="w-full py-3 px-4 border border-gray-300 rounded-md"
//                     >
//                       <option value="en">English</option>
//                       <option value="ta">Tamil</option>
//                     </select>
//                   </div>

//                   {/* Role */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
//                     <select
//                       name="role"
//                       value={formData.role}
//                       onChange={handleChange}
//                       className="w-full py-3 px-4 border border-gray-300 rounded-md"
//                     >
//                       <option value="user">User</option>
//                       <option value="administrator">Administrator</option>
//                     </select>
//                   </div>
//                 </div>

//                 {/* Address */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
//                   <input
//                     type="text"
//                     name="address"
//                     value={formData.address}
//                     onChange={handleChange}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-md"
//                   />
//                 </div>

//                 {/* Actions */}
//                 <div className="flex space-x-4">
//                   <button
//                     type="submit"
//                     className="flex items-center px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700"
//                   >
//                     <Save className="h-4 w-4 mr-2" />
//                     Save Changes
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setEditing(false)}
//                     className="px-6 py-3 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </form>
//             ) : (
//               <div className="space-y-6">
//                 {/* Display section remains same */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                     <User className="h-8 w-8 text-blue-600 mr-4" />
//                     <div>
//                       <p className="text-sm text-gray-600">Username</p>
//                       <p className="text-lg font-medium">{user.username}</p>
//                     </div>
//                   </div>

//                   <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                     <Mail className="h-8 w-8 text-green-600 mr-4" />
//                     <div>
//                       <p className="text-sm text-gray-600">Email</p>
//                       <p className="text-lg font-medium">{user.email}</p>
//                     </div>
//                   </div>

//                   <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                     <Phone className="h-8 w-8 text-purple-600 mr-4" />
//                     <div>
//                       <p className="text-sm text-gray-600">Phone</p>
//                       <p className="text-lg font-medium">{user.phone}</p>
//                     </div>
//                   </div>

//                   <div className="flex items-center p-4 bg-gray-50 rounded-lg">
//                     <Settings className="h-8 w-8 text-orange-600 mr-4" />
//                     <div>
//                       <p className="text-sm text-gray-600">Language</p>
//                       <p className="text-lg font-medium">
//                         {user.language_preference === 'en' ? 'English' : 'Tamil'}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex items-start p-4 bg-gray-50 rounded-lg">
//                   <MapPin className="h-8 w-8 text-red-600 mr-4 mt-1" />
//                   <div>
//                     <p className="text-sm text-gray-600">Address</p>
//                     <p className="text-lg font-medium">{user.address}</p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { User, Mail, Phone, MapPin, Settings, Save, X } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { t } = useLanguage();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    language_preference: user?.language_preference || 'en',
    role: user?.role || 'user',
  });

  // Auto-dismiss messages after 5 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      await updateProfile(formData);
      setMessage({ text: 'Profile updated successfully!', type: 'success' });
      setEditing(false);
    } catch (err: any) {
      console.error('Failed to update profile:', err);
      setMessage({ text: err.message || 'Failed to update profile', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {/* Message Popup */}
      {message && (
  <div
    className={`fixed top-4 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-md shadow-lg text-white z-50 transition-all duration-300 ${
      message.type === 'success' ? 'bg-green-600' : 'bg-red-600'
    }`}
  >
    {message.text}
  </div>
)}


      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8">
            <div className="flex items-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                <User className="h-10 w-10 text-blue-600" />
              </div>
              <div className="ml-6">
                <h1 className="text-2xl font-bold text-white">{user.username}</h1>
                <p className="text-blue-100">{user.email}</p>
                <span className="inline-block bg-blue-500 text-white text-xs px-2 py-1 rounded-full mt-2">
                {user.role === 'ADMIN' 
                  ? 'Administrator' 
                  : user.role === 'SERVICE_PROVIDER' 
                    ? 'Service Provider' 
                    : 'User'}
              </span>

              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">{t("Profile_Information")}</h2>
              <button
                onClick={() => setEditing(!editing)}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                <Settings className="h-4 w-4 mr-2" />
                {editing ? t("Cancel") : t("Edit_Profile")}

              </button>
            </div>

            {editing ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Username */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("username")}</label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("email")}</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("phone")}</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md"
                    />
                  </div>

                  {/* Language */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("language")}</label>
                    <select
                      name="language_preference"
                      value={formData.language_preference}
                      onChange={handleChange}
                      className="w-full py-3 px-4 border border-gray-300 rounded-md"
                    >
                      <option value="en">English</option>
                      <option value="ta">Tamil</option>
                    </select>
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t("address")}</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md"
                  />
                </div>

                {/* Actions */}
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {loading ? 'Saving...' : t('Save_Changes')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="px-6 py-3 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                  >
                    {t("Cancel")}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                {/* Display section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <User className="h-8 w-8 text-blue-600 mr-4" />
                    <div>
                      <p className="text-sm text-gray-600">{t("username")}</p>
                      <p className="text-lg font-medium">{user.username}</p>
                    </div>
                  </div>

                  <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <Mail className="h-8 w-8 text-green-600 mr-4" />
                    <div>
                      <p className="text-sm text-gray-600">{t("email")}</p>
                      <p className="text-lg font-medium">{user.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <Phone className="h-8 w-8 text-purple-600 mr-4" />
                    <div>
                      <p className="text-sm text-gray-600">{t("phone")}</p>
                      <p className="text-lg font-medium">{user.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <Settings className="h-8 w-8 text-orange-600 mr-4" />
                    <div>
                      <p className="text-sm text-gray-600">{t("language")}</p>
                      <p className="text-lg font-medium">
                        {user.language_preference === 'en' ? 'English' : 'Tamil'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                  <MapPin className="h-8 w-8 text-red-600 mr-4 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">{t("address")}</p>
                    <p className="text-lg font-medium">{user.address}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;