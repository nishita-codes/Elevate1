import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

 export const Navbar = () => {
  const navigate = useNavigate();
   const [requestCount, setRequestCount] = useState(4);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleNotificationClick = () => {
    navigate('/requests');
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleMenuItemClick = (path) => {
    navigate(path);
    setIsDropdownOpen(false); 
  };

  return (
    <div className="fixed top-0 left-64 w-320 h-16 bg-white shadow-md flex items-center justify-end px-6 z-50">
      <div className="flex items-center space-x-6">
        {/* Notification Icon with click handler */}
        <div 
          className="text-gray-600 hover:text-gray-900 cursor-pointer"
          onClick={handleNotificationClick}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
          {requestCount > 0 && (
            <span className="absolute top-5 right-23 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
              {requestCount}
            </span>
          )}
        </div>
        
        {/* Profile Picture and Dropdown Menu */}
        <div className="relative">
          <div
            className="w-10 h-10 rounded-full overflow-hidden cursor-pointer"
            onClick={toggleDropdown}
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80"
              alt="User Profile"
              className="w-full h-full object-cover"
            />
             
          </div>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
              <button
                onClick={() => handleMenuItemClick('/profile')}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
              >
                View Profile
              </button>
              <button
                onClick={() => handleMenuItemClick('/change-role')}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
              >
                Change Role
              </button>
              <button
                onClick={() => handleMenuItemClick('/settings')}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
              >
                Settings
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;