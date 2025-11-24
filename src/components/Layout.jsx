import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiHome, FiBook, FiUsers, FiBarChart2, FiLogOut } from 'react-icons/fi';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation(); // To highlight active link
  const user = JSON.parse(localStorage.getItem('user'));

  const logout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  // Helper to style active links
  const NavItem = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to;
    return (
      <li>
        <Link 
          to={to} 
          className={`group flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 ease-in-out
            ${isActive 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
              : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
        >
          <Icon className={`text-xl ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
          <span className="font-medium tracking-wide text-sm">{label}</span>
        </Link>
      </li>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      
      {/* --- SIDEBAR --- */}
      <div className="w-72 bg-slate-900 text-white flex flex-col shadow-2xl relative overflow-hidden">
        
        {/* Abstract Gradient Background (Subtle) */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-indigo-900/20 to-slate-900 pointer-events-none"></div>

        {/* Brand Section */}
        <div className="p-8 z-10">
          <h1 className="text-3xl font-black tracking-tighter text-white">
            Presenzo<span className="text-indigo-500">.</span>
          </h1>
          <p className="text-[10px] font-bold text-slate-500 tracking-[0.2em] mt-1 uppercase">
            Admin Workspace
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 z-10 overflow-y-auto">
          <ul className="space-y-2">
            <NavItem to="/dashboard" icon={FiHome} label="Dashboard" />
            <NavItem to="/courses" icon={FiBook} label="Manage Courses" />
            <NavItem to="/users" icon={FiUsers} label="Manage Users" />
            <NavItem to="/reports" icon={FiBarChart2} label="Attendance Reports" />
          </ul>
        </nav>

        {/* User Profile & Logout Section */}
        <div className="p-4 z-10">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50 backdrop-blur-sm">
            <div className="flex items-center space-x-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
                {user?.name?.charAt(0) || 'A'}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-white truncate">{user?.name}</p>
                <p className="text-xs text-slate-400 truncate">{user?.email}</p>
              </div>
            </div>
            
            <button 
              onClick={logout} 
              className="w-full flex items-center justify-center space-x-2 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 py-2.5 rounded-xl transition-all duration-200 text-sm font-semibold border border-red-500/20 hover:border-red-500"
            >
              <FiLogOut />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

      </div>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-slate-50 relative">
        {/* Top Header Bar (Optional, adds depth) */}
        <div className="h-16 bg-white border-b border-slate-200 flex items-center px-8 justify-between shrink-0">
           <h2 className="text-lg font-semibold text-slate-700 capitalize">
             {location.pathname.replace('/', '') || 'Dashboard'}
           </h2>
           <div className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider">
             Admin Access
           </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto">
             {children}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Layout;