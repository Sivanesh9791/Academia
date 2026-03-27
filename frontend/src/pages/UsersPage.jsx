import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/users?page=${page}&limit=10&search=${search}`);
      if (data.success) {
        setUsers(data.data);
        setTotalPages(data.pages);
      }
    } catch (error) {
      console.error('Failed to fetch users', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchUsers();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [page, search]);

  const columns = [
    { header: '#', render: (row, idx) => (page - 1) * 10 + idx + 1 },
    { header: 'Full Name', render: (row) => `${row.first_name} ${row.last_name}` },
    { header: 'Email', accessor: 'email' },
    { header: 'Phone', accessor: 'phone_number' },
    { header: 'Status', render: (row) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.is_active ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300'}`}>
        {row.is_active ? 'Active' : 'Inactive'}
      </span>
    )},
    { header: 'Joined Date', render: (row) => new Date(row.created_at).toLocaleDateString() },
    { header: 'Action', render: (row) => (
      <button 
        onClick={() => {
          setSelectedUser(row);
          setIsModalOpen(true);
        }}
        className="text-blue-600 hover:text-blue-800 dark:hover:text-blue-400 font-medium transition-colors"
      >
        View Profile
      </button>
    )}
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Registered Users</h1>
      </div>

      <DataTable 
        columns={columns} 
        data={users} 
        onSearch={setSearch} 
        searchValue={search} 
        searchPlaceholder="Search by name or email..."
      />

      {loading && <div className="py-4"><LoadingSpinner /></div>}

      <div className="flex justify-between items-center">
        <button 
          disabled={page === 1} 
          onClick={() => setPage(page - 1)}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded disabled:opacity-50 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          Previous
        </button>
        <span className="text-sm text-gray-600 dark:text-gray-400">Page {page} of {totalPages}</span>
        <button 
          disabled={page === totalPages} 
          onClick={() => setPage(page + 1)}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded disabled:opacity-50 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          Next
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="User Profile Details">
        {selectedUser && (
          <div className="space-y-4 mt-2">
            <div className="flex items-center space-x-4 border-b border-gray-200 dark:border-gray-700 pb-4">
              <div className="h-16 w-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-300">
                  {selectedUser.first_name?.[0]}{selectedUser.last_name?.[0]}
                </span>
              </div>
              <div className="overflow-hidden">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white truncate">
                  {selectedUser.first_name} {selectedUser.last_name}
                </h3>
                <span className={`inline-flex mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${selectedUser.is_active ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300'}`}>
                  {selectedUser.is_active ? 'Active User' : 'Inactive User'}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-lg border border-gray-100 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold tracking-wider">Email</p>
                <p className="font-medium text-gray-900 dark:text-white mt-1 break-all">{selectedUser.email}</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-lg border border-gray-100 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold tracking-wider">Phone</p>
                <p className="font-medium text-gray-900 dark:text-white mt-1">{selectedUser.phone_number}</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-lg border border-gray-100 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold tracking-wider">Joined Date</p>
                <p className="font-medium text-gray-900 dark:text-white mt-1">
                  {new Date(selectedUser.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-lg border border-gray-100 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold tracking-wider">User ID</p>
                <p className="font-medium text-gray-900 dark:text-white mt-1 text-xs break-all">
                  {selectedUser.id}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default UsersPage;
