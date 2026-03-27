import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { Users, BookOpen, Calendar, TrendingUp } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/dashboard/stats');
        if (data.success) {
          setStats(data.data);
        }
      } catch (error) {
        console.error("Error fetching stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="mt-20"><LoadingSpinner /></div>;
  if (!stats) return <div className="mt-20 text-center text-gray-500 dark:text-gray-400">Failed to load statistics.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Users" value={stats.totalUsers} icon={<Users size={24} className="text-blue-500" />} />
        <StatCard title="Total Teachers" value={stats.totalTeachers} icon={<BookOpen size={24} className="text-purple-500" />} />
        <StatCard title="Newest Join Year" value={stats.newestJoinYear} icon={<Calendar size={24} className="text-emerald-500" />} />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden mt-8">
        <div className="p-5 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <TrendingUp size={20} className="text-gray-500" />
                Recently Added Teachers
            </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/50 text-gray-600 dark:text-gray-300 text-sm font-semibold uppercase">
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">University</th>
                <th className="px-6 py-4">Subject</th>
                <th className="px-6 py-4 border-l border-gray-200 dark:border-gray-700 text-right">Experience</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700 text-sm">
              {stats.recentTeachers.map((teacher, idx) => (
                <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-gray-700 dark:text-gray-300">
                  <td className="px-6 py-4 font-medium">
                      {teacher.user?.first_name} {teacher.user?.last_name}
                  </td>
                  <td className="px-6 py-4">{teacher.university_name}</td>
                  <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200">
                          {teacher.subject_specialization}
                      </span>
                  </td>
                  <td className="px-6 py-4 border-l border-gray-200 dark:border-gray-700 text-right font-semibold">
                      {teacher.experience_years} yrs
                  </td>
                </tr>
              ))}
              {stats.recentTeachers.length === 0 && (
                <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">No teachers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex items-center space-x-4 transform transition-all hover:scale-[1.02] hover:shadow-md cursor-default">
    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
      <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
    </div>
  </div>
);

export default DashboardPage;
