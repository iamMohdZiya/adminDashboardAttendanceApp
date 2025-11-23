import { useEffect, useState } from 'react';
import api from '../utils/api';
import Layout from '../components/Layout'; // Import Layout

const Dashboard = () => {
  const [stats, setStats] = useState({ students: 0, faculty: 0, rooms: 0, activeSessions: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/admin/stats');
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch stats");
      }
    };
    fetchStats();
  }, []);

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         {/* ... (Keep your existing stats cards logic here) ... */}
         {/* Just for reference if you lost it: */}
         <div className="bg-white p-6 rounded shadow border-l-4 border-blue-500">
            <h3>Students</h3><p className="text-2xl font-bold">{stats.students}</p>
         </div>
         <div className="bg-white p-6 rounded shadow border-l-4 border-green-500">
            <h3>Faculty</h3><p className="text-2xl font-bold">{stats.faculty}</p>
         </div>
         <div className="bg-white p-6 rounded shadow border-l-4 border-yellow-500">
            <h3>Rooms</h3><p className="text-2xl font-bold">{stats.rooms}</p>
         </div>
         <div className="bg-white p-6 rounded shadow border-l-4 border-red-500">
            <h3>Active Sessions</h3><p className="text-2xl font-bold">{stats.activeSessions}</p>
         </div>
      </div>
    </Layout>
  );
};

export default Dashboard;