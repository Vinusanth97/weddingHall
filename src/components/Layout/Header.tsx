// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../contexts/AuthContext';
// import { useLanguage } from '../../contexts/LanguageContext';
// import { Menu, User, Bell, LogOut, Settings, Calendar } from 'lucide-react';

// const Header: React.FC = () => {
//   const { user, logout, isAdmin } = useAuth();
//   const { language, setLanguage, t } = useLanguage();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//   };

//   const toggleLanguage = () => {
//     setLanguage(language === 'en' ? 'ta' : 'en');
//   };

//   return (
//     <header className="bg-white shadow-lg border-b border-gray-200">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center py-6">
//           {/* Logo */}
//           <Link to="/" className="flex items-center space-x-2">
//             <Calendar className="h-8 w-8 text-blue-600" />
//             <span className="text-xl font-bold text-gray-900">
//               Event Management System<br />Mahiladitivu
//             </span>
//           </Link>

//           {/* Navigation + Right Side */}
//           <div className="flex items-center space-x-6">
//             {/* Navigation Links */}
//             <nav className="flex items-center space-x-6">
//               <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">
//                 {t('home')}
//               </Link>
//               <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors">
//                 {t('aboutUs')}
//               </Link>
//               <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">
//                 {t('contact')}
//               </Link>
//               <Link to="/halls" className="text-gray-700 hover:text-blue-600 transition-colors">
//                 {t('halls')}
//               </Link>

//               {user && (
//                 <>
//                   <Link to="/bookings" className="text-gray-700 hover:text-blue-600 transition-colors">
//                     {t('bookings')}
//                   </Link>
//                   <Link
//                     to="/notifications"
//                     className="text-gray-700 hover:text-blue-600 transition-colors flex items-center"
//                   >
//                     <Bell className="h-4 w-4 mr-1" />
//                     {t('notifications')}
//                   </Link>
//                 </>
//               )}

//               {isAdmin && (
//                 <Link to="/admin" className="text-red-600 font-semibold hover:text-red-700 transition-colors">
//                   {t('admin')}
//                 </Link>
//               )}
//             </nav>

//             {/* Language Toggle */}
//             <button
//               onClick={toggleLanguage}
//               className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
//             >
//               {language === 'en' ? 'தமிழ்' : 'English'}
//             </button>

//             {/* User Menu or Auth Links */}
//             {user ? (
//               <div className="relative group">
//                 <button className="flex items-center space-x-2 text-gray-700 hover:text-blue-600">
//                   <User className="h-5 w-5" />
//                   <span className="hidden md:block">{user.username}</span>
//                 </button>

//                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
//                   <Link
//                     to="/profile"
//                     className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                   >
//                     <Settings className="h-4 w-4 mr-2" />
//                     {t('profile')}
//                   </Link>
//                   <button
//                     onClick={handleLogout}
//                     className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                   >
//                     <LogOut className="h-4 w-4 mr-2" />
//                     {t('logout')}
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               <div className="flex items-center space-x-2">
//                 <Link to="/login" className="text-gray-700 hover:text-blue-600 transition-colors">
//                   {t('login')}
//                 </Link>
//                 <Link
//                   to="/register"
//                   className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
//                 >
//                   {t('register')}
//                 </Link>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Menu, User, Bell, LogOut, Settings, Calendar, X } from 'lucide-react';

const Header: React.FC = () => {
  const { user, logout, isAdmin, isProvider } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ta' : 'en');
  };

  return (
    <header className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Calendar className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">
              Event Management System<br />Mahiladitivu
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">

            {/* Navigation */}
            <nav className="flex items-center space-x-6">
              <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">{t('home')}</Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors">{t('aboutUs')}</Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">{t('contact')}</Link>
              <Link to="/halls" className="text-gray-700 hover:text-blue-600 transition-colors">{t('halls')}</Link>
              {user && (
                <>
                  <Link to="/bookings" className="text-gray-700 hover:text-blue-600 transition-colors">{t('bookings')}</Link>
                  <Link to="/notifications" className="text-gray-700 hover:text-blue-600 transition-colors flex items-center">
                    <Bell className="h-4 w-4 mr-1" />
                    {t('notifications')}
                  </Link>
                </>
              )}
              {isAdmin && <Link to="/admin" className="text-gray-700 hover:text-blue-600 transition-colors">{t('admin')}</Link>}
              {isProvider && <Link to="/provider" className="text-gray-700 hover:text-blue-600 transition-colors">{t('Provider')}</Link>}
            </nav>

            {/* Language Toggle */}
            <button onClick={toggleLanguage} className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors">
              {language === 'en' ? 'தமிழ்' : 'English'}
            </button>

            {/* User Menu */}
            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 text-gray-700 hover:text-blue-600">
                  <User className="h-5 w-5" />
                  <span className="hidden md:block">{user.username}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <Link to="/profile" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <Settings className="h-4 w-4 mr-2" /> {t('profile')}
                  </Link>
                  <button onClick={handleLogout} className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <LogOut className="h-4 w-4 mr-2" /> {t('logout')}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="text-gray-700 hover:text-blue-600 transition-colors">{t('login')}</Link>
                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">{t('register')}</Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-4">
          <Link to="/" className="block text-gray-700 hover:text-blue-600">{t('home')}</Link>
          <Link to="/about" className="block text-gray-700 hover:text-blue-600">{t('aboutUs')}</Link>
          <Link to="/contact" className="block text-gray-700 hover:text-blue-600">{t('contact')}</Link>
          <Link to="/halls" className="block text-gray-700 hover:text-blue-600">{t('halls')}</Link>
          {user && (
            <>
              <Link to="/bookings" className="block text-gray-700 hover:text-blue-600">{t('bookings')}</Link>
              <Link to="/notifications" className="block text-gray-700 hover:text-blue-600">{t('notifications')}</Link>
            </>
          )}
          {isAdmin && <Link to="/admin" className="block text-gray-700 hover:text-blue-600">{t('admin')}</Link>}
          {isProvider && <Link to="/provider" className="block text-gray-700 hover:text-blue-600">{t('Provider')}</Link>}
          <button onClick={toggleLanguage} className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors">
            {language === 'en' ? 'தமிழ்' : 'English'}
          </button>
          {user ? (
            <>
              <Link to="/profile" className="block text-gray-700 hover:text-blue-600">{t('profile')}</Link>
              <button onClick={handleLogout} className="block text-gray-700 hover:text-blue-600 w-full text-left">{t('logout')}</button>
            </>
          ) : (
            <>
              <Link to="/login" className="block text-gray-700 hover:text-blue-600">{t('login')}</Link>
              <Link to="/register" className="block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">{t('register')}</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
