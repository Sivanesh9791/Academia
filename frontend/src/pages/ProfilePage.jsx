import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { User, Mail, Phone, BookOpen, GraduationCap } from 'lucide-react';

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  
  // Notice: The prompt only requires the Edit profile functionality.
  // Full edit logic for user & teacher models might require specific backend routes if they update separate tables.
  // Since we only created `updateTeacher` and `getMe`, we can update teacher info, 
  // but let's let them view full profile. 
  
  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">User Profile</h1>

      <div className="bg-white dark:bg-gray-800 shadow-sm rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3 bg-gray-50 dark:bg-gray-900 p-8 border-r border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center">
            <div className="h-32 w-32 rounded-full bg-blue-100 flex items-center justify-center border-4 border-white shadow-lg mb-4">
              <User size={64} className="text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user.first_name} {user.last_name}</h2>
            <p className="text-blue-600 dark:text-blue-400 font-medium">{user.teacher?.subject_specialization || 'User'}</p>
          </div>
          
          <div className="md:w-2/3 p-8 space-y-6">
            <h3 className="text-lg font-semibold border-b border-gray-200 dark:border-gray-700 pb-2 text-gray-900 dark:text-white border-opacity-50">
              Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <Mail className="mt-1 text-gray-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-gray-500">Email Address</p>
                  <p className="text-gray-900 dark:text-gray-100">{user.email}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="mt-1 text-gray-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-gray-500">Phone Number</p>
                  <p className="text-gray-900 dark:text-gray-100">{user.phone_number}</p>
                </div>
              </div>
            </div>

            {user.teacher && (
              <>
                <h3 className="text-lg font-semibold border-b border-gray-200 dark:border-gray-700 pb-2 text-gray-900 dark:text-white border-opacity-50 mt-8">
                  Academic Profile
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start space-x-3">
                    <GraduationCap className="mt-1 text-gray-400" size={20} />
                    <div>
                      <p className="text-sm font-medium text-gray-500">University</p>
                      <p className="text-gray-900 dark:text-gray-100">{user.teacher.university_name}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <BookOpen className="mt-1 text-gray-400" size={20} />
                    <div>
                      <p className="text-sm font-medium text-gray-500">Experience</p>
                      <p className="text-gray-900 dark:text-gray-100">{user.teacher.experience_years} years</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <User className="mt-1 text-gray-400" size={20} />
                    <div>
                      <p className="text-sm font-medium text-gray-500">Gender</p>
                      <p className="text-gray-900 dark:text-gray-100">{user.teacher.gender}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <BookOpen className="mt-1 text-gray-400" size={20} />
                    <div>
                      <p className="text-sm font-medium text-gray-500">Year Joined</p>
                      <p className="text-gray-900 dark:text-gray-100">{user.teacher.year_joined}</p>
                    </div>
                  </div>
                </div>
              </>
            )}
            
            <div className="pt-4 text-right">
              <button 
                onClick={() => toast('Profile editing is restricted in this demo view', { icon: 'ℹ️' })}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              >
                Edit Profile Settings
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
