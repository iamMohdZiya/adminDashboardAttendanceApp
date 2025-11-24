import { useState, useEffect, useRef } from 'react';
import api from '../utils/api';
import Layout from '../components/Layout';
import Papa from 'papaparse'; // <--- Import Parser
import { 
  FiUser, FiMail, FiLock, FiHash, FiLayers, FiUsers, 
  FiBriefcase, FiShield, FiPlus, FiSearch, FiUpload, FiDownload, FiFileText
} from 'react-icons/fi';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('student');
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef(null);
  
  // Manual Form State
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'student',
    rollNo: '', staffId: '', dept: ''
  });

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/admin/users');
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  // --- MANUAL SUBMIT ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', formData);
      alert('User Created Successfully');
      setFormData({ name: '', email: '', password: '', role: 'student', rollNo: '', staffId: '', dept: '' });
      fetchUsers();
    } catch (error) {
      alert('Error: Email might be duplicate.');
    }
  };

  // --- BULK UPLOAD HANDLER ---
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true, // Uses first row as keys (name, email, etc.)
      skipEmptyLines: true,
      complete: async (results) => {
        const parsedData = results.data;
        if (parsedData.length === 0) {
          alert("File is empty or invalid format.");
          return;
        }

        // Validate format based on active tab
        const firstRow = parsedData[0];
        if (!firstRow.email || !firstRow.name) {
          alert("Invalid CSV Format. Headers must be: name, email, dept, rollNo/staffId");
          return;
        }

        try {
          setLoading(true);
          const { data } = await api.post('/auth/register-bulk', {
            users: parsedData,
            role: activeTab // Uses the currently selected tab (student/faculty)
          });
          alert(data.message);
          fetchUsers();
        } catch (error) {
          alert("Bulk upload failed.");
        } finally {
          setLoading(false);
          // Reset file input
          if(fileInputRef.current) fileInputRef.current.value = "";
        }
      }
    });
  };

  // --- DOWNLOAD TEMPLATE ---
  const downloadTemplate = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    if (activeTab === 'student') {
      csvContent += "name,email,dept,rollNo,password\nJohn Doe,john@college.edu,MCA,19CS01,123456";
    } else {
      csvContent += "name,email,dept,staffId,password\nDr. Smith,smith@college.edu,CSE,FAC01,123456";
    }
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${activeTab}_import_template.csv`);
    document.body.appendChild(link);
    link.click();
  };

  const filteredUsers = users.filter(user => user.role === activeTab);

  const TabButton = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center space-x-2 px-6 py-3 text-sm font-bold transition-all border-b-2 
        ${activeTab === id 
          ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' 
          : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
        }`}
    >
      <Icon className="text-lg" />
      <span>{label}</span>
      <span className={`ml-2 px-2 py-0.5 rounded-full text-xs 
        ${activeTab === id ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500'}`}>
        {users.filter(u => u.role === id).length}
      </span>
    </button>
  );

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">User Management</h1>
        <p className="text-slate-500 mt-1">Register new users manually or via bulk import.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* --- LEFT COL: FORMS --- */}
        <div className="lg:col-span-1 space-y-6 sticky top-6">
          
          {/* 1. MANUAL REGISTRATION CARD */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-50">
              <div className="h-10 w-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                <FiPlus className="text-xl" />
              </div>
              <h2 className="text-lg font-bold text-slate-800">Manual Entry</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Role</label>
                <div className="relative">
                  <select className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700 font-medium appearance-none"
                    value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
                    <option value="student">Student</option>
                    <option value="faculty">Faculty</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>

              {/* Name */}
              <input required type="text" placeholder="Full Name" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />

              {/* Email */}
              <input required type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700"
                value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />

              {/* Password */}
              <input required type="password" placeholder="Password" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700"
                value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />

              {/* Conditional Fields */}
              {(formData.role === 'student' || formData.role === 'faculty') && (
                <input required type="text" placeholder="Department (e.g. MCA)" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700"
                  value={formData.dept} onChange={e => setFormData({...formData, dept: e.target.value})} />
              )}
              {formData.role === 'student' && (
                <input required type="text" placeholder="Roll Number" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700"
                  value={formData.rollNo} onChange={e => setFormData({...formData, rollNo: e.target.value})} />
              )}
              {formData.role === 'faculty' && (
                <input required type="text" placeholder="Staff ID" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700"
                  value={formData.staffId} onChange={e => setFormData({...formData, staffId: e.target.value})} />
              )}

              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-500/30 transition-all active:scale-[0.98] mt-2">
                Create User
              </button>
            </form>
          </div>

          {/* 2. BULK IMPORT CARD (NEW) */}
          {activeTab !== 'admin' && (
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl shadow-lg text-white relative overflow-hidden">
               {/* Decor */}
               <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-indigo-500 opacity-20 rounded-full blur-2xl"></div>
               
               <div className="flex items-center space-x-3 mb-4 relative z-10">
                 <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center">
                   <FiFileText className="text-xl" />
                 </div>
                 <h2 className="text-lg font-bold">Bulk Import</h2>
               </div>
               
               <p className="text-slate-400 text-sm mb-4 relative z-10">
                 Upload a CSV file to register multiple <strong>{activeTab}s</strong> at once.
               </p>

               <div className="flex space-x-3 relative z-10">
                 <button 
                   onClick={downloadTemplate}
                   className="flex-1 flex items-center justify-center px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold transition-colors"
                 >
                   <FiDownload className="mr-2" /> Template
                 </button>
                 
                 <label className="flex-1 flex items-center justify-center px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-xs font-bold cursor-pointer transition-colors shadow-lg shadow-indigo-500/30">
                   <FiUpload className="mr-2" /> Upload CSV
                   <input 
                     type="file" 
                     accept=".csv" 
                     className="hidden" 
                     ref={fileInputRef}
                     onChange={handleFileUpload}
                   />
                 </label>
               </div>
            </div>
          )}

        </div>

        {/* --- RIGHT COL: USER DIRECTORY --- */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            
            {/* Tabs */}
            <div className="flex border-b border-slate-100 overflow-x-auto">
              <TabButton id="student" label="Students" icon={FiUsers} />
              <TabButton id="faculty" label="Faculty" icon={FiBriefcase} />
              <TabButton id="admin" label="Admins" icon={FiShield} />
            </div>

            {/* Table Area */}
            <div className="overflow-auto max-h-[700px]">
              {loading ? (
                <div className="p-10 text-center text-slate-400">Loading users...</div>
              ) : filteredUsers.length === 0 ? (
                <div className="p-10 text-center flex flex-col items-center">
                   <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-300 text-3xl">
                     <FiSearch />
                   </div>
                   <h3 className="text-slate-800 font-bold">No Users Found</h3>
                   <p className="text-slate-500 text-sm">There are no {activeTab}s in the system yet.</p>
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 sticky top-0 z-10">
                    <tr>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User Profile</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Email</th>
                      {activeTab !== 'admin' && (
                         <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Department</th>
                      )}
                      {activeTab === 'student' && (
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Roll No</th>
                      )}
                      {activeTab === 'faculty' && (
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Staff ID</th>
                      )}
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredUsers.map((user) => (
                      <tr key={user._id} className="hover:bg-indigo-50/30 transition-colors group">
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            <div className={`h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold text-white
                              ${user.role === 'admin' ? 'bg-red-400' : user.role === 'faculty' ? 'bg-purple-400' : 'bg-blue-400'}`}>
                              {user.name.charAt(0)}
                            </div>
                            <span className="font-semibold text-slate-700">{user.name}</span>
                          </div>
                        </td>
                        <td className="p-4 text-sm text-slate-500">{user.email}</td>
                        {activeTab !== 'admin' && (
                          <td className="p-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-800">
                              {user.dept || 'N/A'}
                            </span>
                          </td>
                        )}
                        {activeTab === 'student' && (
                          <td className="p-4 text-sm font-mono text-slate-600">{user.rollNo || '-'}</td>
                        )}
                        {activeTab === 'faculty' && (
                          <td className="p-4 text-sm font-mono text-slate-600">{user.staffId || '-'}</td>
                        )}
                        <td className="p-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-bold uppercase tracking-wide
                            ${user.role === 'admin' ? 'bg-red-50 text-red-600 border border-red-100' :
                              user.role === 'faculty' ? 'bg-purple-50 text-purple-600 border border-purple-100' :
                              'bg-blue-50 text-blue-600 border border-blue-100'
                            }`}>
                            {user.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
};

export default Users;