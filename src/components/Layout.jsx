import { Link, useNavigate } from 'react-router-dom';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const logout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-4 text-xl font-bold border-b border-gray-700">
          Admin Panel
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <Link to="/dashboard" className="block p-2 hover:bg-gray-700 rounded">
                Dashboard
              </Link>
            </li>
           
            <li>
              <Link to="/courses" className="block p-2 hover:bg-gray-700 rounded">
                Manage Courses
              </Link>
            </li>
            <li>
              <Link to="/users" className="block p-2 hover:bg-gray-700 rounded">
                Manage Users
              </Link>
            </li>
            <li>
                <Link to="/reports" className="block p-2 hover:bg-gray-700 rounded">
                                     Attendance Reports
                </Link>
            </li>
          </ul>
        </nav>
        <div className="p-4 border-t border-gray-700">
          <p className="text-sm text-gray-400 mb-2">Logged in as: {user?.name}</p>
          <button 
            onClick={logout} 
            className="w-full bg-red-600 hover:bg-red-700 p-2 rounded text-sm"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-8">
        {children}
      </div>
    </div>
  );
};

export default Layout;