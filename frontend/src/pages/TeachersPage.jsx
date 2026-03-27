import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import DataTable from '../components/DataTable';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Trash2, Edit } from 'lucide-react';

const TeachersPage = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [genderFilter, setGenderFilter] = useState('');
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const { register, handleSubmit, reset } = useForm();

  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/teachers?page=${page}&limit=10&gender=${genderFilter}`);
      if (data.success) {
        setTeachers(data.data);
        setTotalPages(data.pages || 1);
      }
    } catch (error) {
      console.error('Failed to fetch teachers', error);
      toast.error('Failed to load teachers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, [page, genderFilter]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this teacher? This will also delete their user account.')) {
      try {
        await api.delete(`/teachers/${id}`);
        toast.success('Teacher deleted successfully');
        fetchTeachers();
      } catch (error) {
        toast.error('Error deleting teacher');
      }
    }
  };

  const openEditModal = (teacher) => {
    setSelectedTeacher(teacher);
    reset({
      university_name: teacher.university_name,
      gender: teacher.gender,
      subject_specialization: teacher.subject_specialization,
      experience_years: teacher.experience_years,
      year_joined: teacher.year_joined
    });
    setIsEditModalOpen(true);
  };

  const onEditSubmit = async (data) => {
    try {
      await api.put(`/teachers/${selectedTeacher.id}`, data);
      toast.success('Teacher updated successfully');
      setIsEditModalOpen(false);
      fetchTeachers();
    } catch (error) {
      toast.error('Error updating teacher');
    }
  };

  const columns = [
    { header: '#', render: (row, idx) => (page - 1) * 10 + idx + 1 },
    { header: 'Name', render: (row) => `${row.user?.first_name || ''} ${row.user?.last_name || ''}` },
    { header: 'University', accessor: 'university_name' },
    { header: 'Gender', accessor: 'gender' },
    { header: 'Subject', accessor: 'subject_specialization' },
    { header: 'Experience', render: (row) => `${row.experience_years} yrs` },
    { header: 'Year Joined', accessor: 'year_joined' },
    { header: 'Actions', render: (row) => (
      <div className="flex space-x-3">
        <button onClick={() => openEditModal(row)} className="text-blue-500 hover:text-blue-700 transition-colors">
          <Edit size={18} />
        </button>
        <button onClick={() => handleDelete(row.id)} className="text-red-500 hover:text-red-700 transition-colors">
          <Trash2 size={18} />
        </button>
      </div>
    )}
  ];

  const headerActions = (
    <select 
      value={genderFilter} 
      onChange={(e) => { setGenderFilter(e.target.value); setPage(1); }}
      className="border border-gray-300 dark:border-gray-600 rounded-lg py-2 px-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
    >
      <option value="">All Genders</option>
      <option value="Male">Male</option>
      <option value="Female">Female</option>
      <option value="Other">Other</option>
    </select>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Teachers Directory</h1>
      </div>

      <DataTable 
        columns={columns} 
        data={teachers} 
        actions={headerActions}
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

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Teacher Profile">
        <form onSubmit={handleSubmit(onEditSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">University Name</label>
            <input {...register("university_name", { required: true })} className="w-full rounded border border-gray-300 dark:border-gray-600 p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Gender</label>
            <select {...register("gender", { required: true })} className="w-full rounded border border-gray-300 dark:border-gray-600 p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Subject Specialization</label>
            <input {...register("subject_specialization", { required: true })} className="w-full rounded border border-gray-300 dark:border-gray-600 p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Experience Years</label>
            <input type="number" {...register("experience_years", { required: true })} className="w-full rounded border border-gray-300 dark:border-gray-600 p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition">Save Changes</button>
        </form>
      </Modal>
    </div>
  );
};

export default TeachersPage;
