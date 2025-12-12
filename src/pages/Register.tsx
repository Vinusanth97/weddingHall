// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { useLanguage } from '../contexts/LanguageContext';
// import { Mail, Lock, User, Phone, MapPin, Eye, EyeOff, Calendar } from 'lucide-react';

// const Register: React.FC = () =>  {
//   const [formData, setFormData] = useState({
//     firstname: '',
//     lastname: '',
//     username: '',
//     email: '',
//     password: '',
//     confirmPassword: '',
//     phone: '',
//     address: '',
//     role: 'user' as const,
//     language_preference: 'en' as const
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
  
//     const { register, currentUser } = useAuth();  // <-- Here you get currentUser from auth context
//   const { t } = useLanguage();
//   const navigate = useNavigate();

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     if (formData.password !== formData.confirmPassword) {
//       setError('Passwords do not match');
//       setLoading(false);
//       return;
//     }

//     if (formData.password.length < 6) {
//       setError('Password must be at least 6 characters long');
//       setLoading(false);
//       return;
//     }

//     try {
//       const success = await register(formData);
//       if (success) {
//         navigate('/halls');
//       } else {
//         setError('Registration failed. Please try again.');
//       }
//     } catch (err) {
//       setError('Registration failed. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div 
//       className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
//       style={{
//         // backgroundImage: 'url(https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg)',
//         backgroundImage: 'url(/images/img3.avif)',  //  Relative to the public folder
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundRepeat: 'no-repeat'
//       }}
//     >
//       <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      
//       {/* <div className="relative max-w-md w-full space-y-8"> */}
//       <div className="relative max-w-xl w-full space-y-8">

//         <div className="bg-white rounded-xl shadow-2xl p-8">
//           <div className="text-center">
//             <div className="flex justify-center mb-4">
//               <Calendar className="h-12 w-12 text-blue-600" />
//             </div>
//             <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
//             <p className="text-gray-600">Join us to book your perfect venue</p>
//           </div>

//           <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//             {error && (
//               <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
//                 {error}
//               </div>
//             )}

//             {/* <div className="space-y-4"> */}
//             {/* Role */}
            
//               <select
//                 id="role"
//                 name="role"
//                 value={currentUser && currentUser.role.toLowerCase() === 'admin' ? formData.role : 'USER'}
//                 onChange={handleChange}
//                 className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 disabled={!currentUser || currentUser.role.toLowerCase() !== 'admin'}
//               >
//                 {/* If user is admin, show full options */}
//                 {currentUser && currentUser.role.toLowerCase() === 'admin' ? (
//                   <>
//                     <option value="">Select a role</option>
//                     <option value="admin">Admin</option>
//                     <option value="serviceProvider">Service Provider</option>
//                     {/* <option value="paymentGetWayProvider">paymentGet Way Provider</option> */}
//                     <option value="user">User</option>
//                   </>
//                 ) : (
//                   // If not admin, just show User option only
//                   <option value="USER">User</option>
//                 )}
//               </select>



//              <div className="flex space-x-4">
              
//                 {/* First Name */}
//                 <div className="w-1/2">
//                   <label htmlFor="firstname" className="block text-sm font-medium text-gray-700 mb-1">
//                     {t('firstname')}
//                   </label>
//                   <div className="relative">
//                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                       <User className="h-5 w-5 text-gray-400" />
//                     </div>
//                     <input
//                       id="firstname"
//                       name="firstname"
//                       type="text"
//                       required
//                       value={formData.firstname}
//                       onChange={handleChange}
//                       className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                       placeholder="Enter your first name"
//                     />
//                   </div>
//                 </div>

//                 {/* Last Name */}
//                 <div className="w-1/2">
//                   <label htmlFor="lastname" className="block text-sm font-medium text-gray-700 mb-1">
//                     {t('lastname')}
//                   </label>
//                   <div className="relative">
//                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                       <User className="h-5 w-5 text-gray-400" />
//                     </div>
//                     <input
//                       id="lastname"
//                       name="lastname"
//                       type="text"
//                       required
//                       value={formData.lastname}
//                       onChange={handleChange}
//                       className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                       placeholder="Enter your last name"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="flex space-x-4">
//                   {/* Username */}
//                   <div className="w-1/2">
//                     <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
//                       {t('username')}
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <User className="h-5 w-5 text-gray-400" />
//                       </div>
//                       <input
//                         id="username"
//                         name="username"
//                         type="text"
//                         required
//                         value={formData.username}
//                         onChange={handleChange}
//                         className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         placeholder="Enter your username"
//                       />
//                     </div>
//                   </div>

//                   {/* Email */}
//                   <div className="w-1/2">
//                     <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//                       {t('email')}
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <Mail className="h-5 w-5 text-gray-400" />
//                       </div>
//                       <input
//                         id="email"
//                         name="email"
//                         type="email"
//                         autoComplete="email"
//                         required
//                         value={formData.email}
//                         onChange={handleChange}
//                         className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         placeholder="Enter your email"
//                       />
//                     </div>
//                   </div>
//                 </div>


//               <div className="flex space-x-4">
//                   {/* Phone */}
//                   <div className="w-1/2">
//                     <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
//                       {t('phone')}
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <Phone className="h-5 w-5 text-gray-400" />
//                       </div>
//                       <input
//                         id="phone"
//                         name="phone"
//                         type="tel"
//                         required
//                         value={formData.phone}
//                         onChange={handleChange}
//                         className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         placeholder="Enter your phone number"
//                       />
//                     </div>
//                   </div>

//                   {/* Address */}
//                   <div className="w-1/2">
//                     <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
//                       {t('address')}
//                     </label>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                         <MapPin className="h-5 w-5 text-gray-400" />
//                       </div>
//                       <input
//                         id="address"
//                         name="address"
//                         type="text"
//                         required
//                         value={formData.address}
//                         onChange={handleChange}
//                         className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         placeholder="Enter your address"
//                       />
//                     </div>
//                   </div>
//                 </div>


//               <div className="flex space-x-4">
//                 {/* Password */}
//                 <div className="w-1/2">
//                   <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
//                     {t('password')}
//                   </label>
//                   <div className="relative">
//                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                       <Lock className="h-5 w-5 text-gray-400" />
//                     </div>
//                     <input
//                       id="password"
//                       name="password"
//                       type={showPassword ? 'text' : 'password'}
//                       autoComplete="new-password"
//                       required
//                       value={formData.password}
//                       onChange={handleChange}
//                       className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                       placeholder="Enter your password"
//                     />
//                     <button
//                       type="button"
//                       className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                       onClick={() => setShowPassword(!showPassword)}
//                     >
//                       {showPassword ? (
//                         <EyeOff className="h-5 w-5 text-gray-400" />
//                       ) : (
//                         <Eye className="h-5 w-5 text-gray-400" />
//                       )}
//                     </button>
//                   </div>
//                 </div>

//                 {/* Confirm Password */}
//                 <div className="w-1/2">
//                   <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
//                     {t('confirmPassword')}
//                   </label>
//                   <div className="relative">
//                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                       <Lock className="h-5 w-5 text-gray-400" />
//                     </div>
//                     <input
//                       id="confirmPassword"
//                       name="confirmPassword"
//                       type={showConfirmPassword ? 'text' : 'password'}
//                       autoComplete="new-password"
//                       required
//                       value={formData.confirmPassword}
//                       onChange={handleChange}
//                       className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                       placeholder="Confirm your password"
//                     />
//                     <button
//                       type="button"
//                       className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                       onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                     >
//                       {showConfirmPassword ? (
//                         <EyeOff className="h-5 w-5 text-gray-400" />
//                       ) : (
//                         <Eye className="h-5 w-5 text-gray-400" />
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </div>


//             <button
//               type="submit"
//               disabled={loading}
//               className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//             >
//               {loading ? 'Creating account...' : t('register')}
//             </button>

//             {/* <div className="text-center">
//               <p className="text-sm text-gray-600">
//                 Already have an account?{' '}
//                 <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">
//                   {t('login')}
//                 </Link>
//               </p>
//             </div> */}
//             {/* Show login link only if no user is currently logged in */}
//            {!currentUser && (
//             <div className="text-center">
//               <p className="text-sm text-gray-600">
//                 Already have an account?{' '}
//                 <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">
//                   Login
//                 </Link>
//               </p>
//             </div>
//           )}

//           <p className="text-sm text-gray-600 mt-2 text-center">
//             {currentUser ? (
//               <Link to="/admin/" className="font-medium text-gray-700 hover:text-gray-900 underline">
//                 ← Back to Admin Dashboard
//               </Link>
//             ) : (
//               <Link to="/" className="font-medium text-gray-700 hover:text-gray-900 underline">
//                 ← Back to Dashboard
//               </Link>
//             )}
//           </p>

//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;import React, { useState } from 'react';
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Mail, Lock, User, Phone, MapPin, Eye, EyeOff, Calendar, AlertCircle } from 'lucide-react';

type UserRole = '' | 'USER' | 'ADMIN' | 'SERVICE_PROVIDER';

interface FormData {
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  address: string;
  role: UserRole;
  language_preference: 'en' | 'ta';
  age?: number;
}

interface FieldError {
  field: string;
  message: string;
}

const Register: React.FC = () => {
  const { register, currentUser } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    firstname: '',
    lastname: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
    role: 'USER',
    language_preference: 'en',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldError[]>([]);

  const isAdmin = currentUser && currentUser.role?.toUpperCase() === 'ADMIN';

  useEffect(() => {
    if (isAdmin) {
      setFormData(prev => ({ ...prev, role: '' }));
    }
  }, [isAdmin]);

  const getFieldError = (fieldName: string): string | null => {
    const err = fieldErrors.find(e => e.field === fieldName);
    return err ? err.message : null;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' ? (value ? Number(value) : undefined) : value,
    }));

    if (fieldErrors.some(err => err.field === name)) {
      setFieldErrors(prev => prev.filter(err => err.field !== name));
    }
    setError('');
  };

  const checkExistingUser = async (email: string, username: string): Promise<FieldError[]> => {
    try {
      const params = new URLSearchParams();
      if (email) params.append('email', email);
      if (username) params.append('username', username);

      const res = await fetch(`http://localhost:8085/api/users/check?${params.toString()}`);
      const data = await res.json();

      const errs: FieldError[] = [];
      if (data.data?.includes('Email already exists')) {
        errs.push({ field: 'email', message: `The email "${email}" is already registered` });
      }
      if (data.data?.includes('Username already exists')) {
        errs.push({ field: 'username', message: `The username "${username}" is already taken` });
      }
      return errs;
    } catch (err) {
      console.error('Error checking user existence', err);
      return [];
    }
  };

  const validateForm = async (): Promise<FieldError[]> => {
    const errors: FieldError[] = [];

    if (!formData.firstname.trim()) errors.push({ field: 'firstname', message: 'First name is required' });
    if (!formData.lastname.trim()) errors.push({ field: 'lastname', message: 'Last name is required' });
    if (!formData.username.trim()) errors.push({ field: 'username', message: 'Username is required' });
    if (!formData.email.trim()) errors.push({ field: 'email', message: 'Email is required' });
    if (!formData.phone.trim()) errors.push({ field: 'phone', message: 'Phone number is required' });
    if (!formData.address.trim()) errors.push({ field: 'address', message: 'Address is required' });
    if (isAdmin && !formData.role) errors.push({ field: 'role', message: 'Role selection is required' });

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      errors.push({ field: 'email', message: 'Please enter a valid email address' });
    }

    const phoneRegex = /^\+?[0-9]{10,15}$/;
    if (formData.phone && !phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      errors.push({ field: 'phone', message: 'Please enter a valid phone number' });
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/;
    if (!passwordRegex.test(formData.password)) {
      errors.push({
        field: 'password',
        message: 'Password must be at least 6 characters, include uppercase, lowercase, number & special character',
      });
    }

    if (formData.password !== formData.confirmPassword) {
      errors.push({ field: 'confirmPassword', message: 'Passwords do not match' });
    }

    // ✅ Always check for existing email/username
    const existingErrors = await checkExistingUser(formData.email, formData.username);
    errors.push(...existingErrors);

    setFieldErrors(errors);
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setError('');
  setFieldErrors([]);

  try {
    const errors = await validateForm(); // frontend + backend existence check
    if (errors.length > 0) {
      const messages = errors.map(err => `${err.field}: ${err.message}`).join(' | ');
      setError(`Registration failed. ${messages}`);
      setLoading(false);
      return;
    }

    const { confirmPassword, ...submitData } = formData;
    const result = await register(submitData);

    if (result.success) {
      navigate('/login', { state: { message: result.message || 'Registration successful! Please login.' } });
    } else {
      setError(result.message || 'Registration failed. Unknown reason.');
    }
  } catch (err: any) {
    setError(err.message || 'Registration failed. Unknown reason.');
  } finally {
    setLoading(false);
  }
};


  return (
    <div
      className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: 'url(/images/img3.avif)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="relative max-w-xl w-full space-y-8">
        <div className="bg-white rounded-xl shadow-2xl p-8">
          <div className="text-center mb-6">
            <Calendar className="h-12 w-12 text-blue-600 mx-auto mb-2" />
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('create_account')}</h2>
            <p className="text-gray-600">{t('joint_us')}</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4 flex items-center">
              <AlertCircle className="h-5 w-5 mr-2" /> {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Role selection for Admin */}
            {isAdmin && (
              <div>
                <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                  {t('userRole')}
                </label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className={`block w-full pl-3 pr-3 py-3 border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    getFieldError('role') ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">{t('select_a_role')}</option>
                  <option value="ADMIN">{t('admin_role')}</option>
                  <option value="SERVICE_PROVIDER">{t('service_provider')}</option>
                  <option value="USER">{t('user_role')}</option>
                </select>
                {getFieldError('role') && <p className="mt-1 text-sm text-red-600">{getFieldError('role')}</p>}
              </div>
            )}

            {/* firstname, lastname */}
            <div className="flex space-x-4">
              <div className="w-1/2">
                <label htmlFor="firstname" className="block text-sm font-medium text-gray-700 mb-1">{t('firstname')}</label>
                <input
                  id="firstname"
                  name="firstname"
                  type="text"
                  value={formData.firstname}
                  onChange={handleChange}
                  className={`block w-full pl-3 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    getFieldError('firstname') ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder={t('Enter_your_firstname')}
                />
                {getFieldError('firstname') && <p className="mt-1 text-sm text-red-600">{getFieldError('firstname')}</p>}
              </div>
              <div className="w-1/2">
                <label htmlFor="lastname" className="block text-sm font-medium text-gray-700 mb-1">{t('lastname')}</label>
                <input
                  id="lastname"
                  name="lastname"
                  type="text"
                  value={formData.lastname}
                  onChange={handleChange}
                  className={`block w-full pl-3 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    getFieldError('lastname') ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder={t('Enter_your_lastname')}
                />
                {getFieldError('lastname') && <p className="mt-1 text-sm text-red-600">{getFieldError('lastname')}</p>}
              </div>
            </div>

            {/* username, email */}
            <div className="flex space-x-4">
              <div className="w-1/2">
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">{t('username')}</label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleChange}
                  className={`block w-full pl-3 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    getFieldError('username') ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder={t('Enter_your_username')}
                />
                {getFieldError('username') && <p className="mt-1 text-sm text-red-600">{getFieldError('username')}</p>}
              </div>
              <div className="w-1/2">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">{t('email')}</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`block w-full pl-3 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    getFieldError('email') ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder={t('Enter_your_email')}
                />
                {getFieldError('email') && <p className="mt-1 text-sm text-red-600">{getFieldError('email')}</p>}
              </div>
            </div>

            {/* phone, address */}
            <div className="flex space-x-4">
              <div className="w-1/2">
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">{t('phone')}</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`block w-full pl-3 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    getFieldError('phone') ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder={t('Enter_your_phone')}
                />
                {getFieldError('phone') && <p className="mt-1 text-sm text-red-600">{getFieldError('phone')}</p>}
              </div>
              <div className="w-1/2">
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">{t('address')}</label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  value={formData.address}
                  onChange={handleChange}
                  className={`block w-full pl-3 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    getFieldError('address') ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder={t('Enter_your_address')}
                />
                {getFieldError('address') && <p className="mt-1 text-sm text-red-600">{getFieldError('address')}</p>}
              </div>
            </div>

            {/* age */}
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">{t('age')}</label>
              <input
                id="age"
                name="age"
                type="number"
                value={formData.age || ''}
                onChange={handleChange}
                min={1}
                max={120}
                className="block w-full pl-3 pr-3 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={t('Enter_your_age')}
              />
            </div>

            {/* password, confirm password */}
            <div className="flex space-x-4">
              <div className="w-1/2">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">{t('password')}</label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    className={`block w-full pl-3 pr-10 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      getFieldError('password') ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder={t('Enter_your_password')}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                  </button>
                </div>
                {getFieldError('password') && <p className="mt-1 text-sm text-red-600">{getFieldError('password')}</p>}
              </div>

              <div className="w-1/2">
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">{t('confirmPassword')}</label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`block w-full pl-3 pr-10 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      getFieldError('confirmPassword') ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder={t('Enter_your_confirm_password')}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                  </button>
                </div>
                {getFieldError('confirmPassword') && <p className="mt-1 text-sm text-red-600">{getFieldError('confirmPassword')}</p>}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Creating account...' : t('register')}
            </button>

            {!currentUser && (
              <p className="text-center text-sm text-gray-600">
                {t("Already_have_an_account")}?{' '}
                <Link to="/login" className="text-blue-600 hover:underline">
                  {t('login')}
                </Link>
              </p>
            )}
            <p className="text-sm text-gray-600 mt-2 text-center">
        {currentUser ? (
              <Link to="/admin/" className="font-medium text-gray-700 hover:text-gray-900 underline">
                ← Back to Admin Dashboard
              </Link>
            ) : (
              <Link to="/" className="font-medium text-gray-700 hover:text-gray-900 underline">
                ← {t("Back_to_Dashboard")}
              </Link>
            )}
          </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
