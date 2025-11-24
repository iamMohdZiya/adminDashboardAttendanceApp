import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import Layout from '../components/Layout';
import { FiUsers, FiBriefcase, FiMapPin, FiActivity, FiPlus, FiArrowRight } from 'react-icons/fi';

const Dashboard = () => {
  const [stats, setStats] = useState({ students: 0, faculty: 0, rooms: 0, activeSessions: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/admin/stats');
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch stats");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Reusable Stat Card Component
  const StatCard = ({ title, value, icon: Icon, colorClass, bgClass }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 group">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{title}</p>
          <h3 className="text-3xl font-black text-slate-800 tracking-tight">
            {loading ? '-' : value}
          </h3>
        </div>
        <div className={`p-3 rounded-xl ${bgClass} group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`text-xl ${colorClass}`} />
        </div>
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard Overview</h1>
          <p className="text-slate-500 mt-1">Welcome back to Presenzo Admin.</p>
        </div>
        <div className="text-sm font-medium text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* --- STATS GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        
        <StatCard 
          title="Total Students" 
          value={stats.students} 
          icon={FiUsers} 
          colorClass="text-blue-600" 
          bgClass="bg-blue-50"
        />
        
        <StatCard 
          title="Total Faculty" 
          value={stats.faculty} 
          icon={FiBriefcase} 
          colorClass="text-purple-600" 
          bgClass="bg-purple-50"
        />
        
        <StatCard 
          title="Locations / Rooms" 
          value={stats.rooms} 
          icon={FiMapPin} 
          colorClass="text-orange-600" 
          bgClass="bg-orange-50"
        />
        
        <StatCard 
          title="Live Sessions" 
          value={stats.activeSessions} 
          icon={FiActivity} 
          colorClass="text-emerald-600" 
          bgClass="bg-emerald-50"
        />

      </div>

      {/* --- QUICK ACTIONS SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Quick Actions Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <Link to="/courses" className="flex items-center p-4 rounded-xl border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/50 transition-all group">
              <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center mr-4 group-hover:bg-indigo-600 transition-colors">
                <FiPlus className="text-indigo-600 group-hover:text-white" />
              </div>
              <div>
                <h4 className="font-bold text-slate-700">Add New Course</h4>
                <p className="text-xs text-slate-400">Assign faculty & set details</p>
              </div>
            </Link>

            <Link to="/users" className="flex items-center p-4 rounded-xl border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/50 transition-all group">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center mr-4 group-hover:bg-blue-600 transition-colors">
                <FiUsers className="text-blue-600 group-hover:text-white" />
              </div>
              <div>
                <h4 className="font-bold text-slate-700">Register Student</h4>
                <p className="text-xs text-slate-400">Add new student to database</p>
              </div>
            </Link>

          </div>
        </div>

        {/* System Status / Promo Card */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg shadow-indigo-500/20 relative overflow-hidden">
           {/* Decorative circles */}
           <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
           <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 bg-purple-400 opacity-20 rounded-full blur-xl"></div>
           
           <h3 className="text-lg font-bold relative z-10">Attendance Reports</h3>
           <p className="text-indigo-100 text-sm mt-2 relative z-10 mb-6">
             Need to analyze attendance trends? Generate detailed CSV reports for any course.
           </p>
           
           <Link to="/reports" className="inline-flex items-center bg-white text-indigo-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-50 transition-colors relative z-10">
             Go to Reports <FiArrowRight className="ml-2" />
           </Link>
        </div>

      </div>
    </Layout>
  );
};

export default Dashboard;