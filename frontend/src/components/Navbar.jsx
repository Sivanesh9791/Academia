import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 z-10">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="text-xl font-semibold text-gray-800 dark:text-gray-100">
          Welcome, {user?.first_name}
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
             <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                 <User size={18} className="text-blue-600 dark:text-blue-300" />
             </div>
             <span className="font-medium hidden sm:block">{user?.first_name} {user?.last_name}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
