import { useState, useEffect } from 'react';
import api from '../utils/api';
import Layout from '../components/Layout';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student', // Default
    rollNo: '',      // For student
    staffId: '',     // For faculty
    dept: ''
  });

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/admin/users');
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // We use the existing auth register route, but called by Admin
      await api.post('/auth/register', formData);
      alert('User Created Successfully');
      setFormData({ 
        name: '', email: '', password: '', role: 'student', 
        rollNo: '', staffId: '', dept: '' 
      });
      fetchUsers();
    } catch (error) {
      alert('Error creating user. Email might be duplicate.');
    }
  };

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">User Management</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Add User Form */}
        <div className="bg-white p-6 rounded shadow md:col-span-1 h-fit">
          <h2 className="text-lg font-semibold mb-4">Register New User</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="block text-sm text-gray-600">Full Name</label>
              <input required type="text" className="w-full border p-2 rounded"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm text-gray-600">Email</label>
              <input required type="email" className="w-full border p-2 rounded"
                value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm text-gray-600">Password</label>
              <input required type="password" className="w-full border p-2 rounded"
                value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm text-gray-600">Role</label>
              <select className="w-full border p-2 rounded"
                value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            
            {/* Conditional Fields */}
            {formData.role === 'student' && (
              <div className="mb-3">
                <label className="block text-sm text-gray-600">Roll Number</label>
                <input required type="text" className="w-full border p-2 rounded"
                  value={formData.rollNo} onChange={e => setFormData({...formData, rollNo: e.target.value})}
                />
              </div>
            )}
            {formData.role === 'faculty' && (
              <div className="mb-3">
                <label className="block text-sm text-gray-600">Staff ID</label>
                <input required type="text" className="w-full border p-2 rounded"
                  value={formData.staffId} onChange={e => setFormData({...formData, staffId: e.target.value})}
                />
              </div>
            )}
            {(formData.role === 'student' || formData.role === 'faculty') && (
  <div className="mb-3">
    <label className="block text-sm text-gray-600">Department</label>
    <input 
      required 
      type="text" 
      placeholder="e.g. MCA" 
      className="w-full border p-2 rounded"
      value={formData.dept} 
      onChange={e => setFormData({...formData, dept: e.target.value})}
    />
  </div>
)}
            
            <button className="w-full bg-blue-600 text-white p-2 rounded mt-2">Create User</button>
          </form>
        </div>

        {/* User List */}
        <div className="bg-white p-6 rounded shadow md:col-span-2">
          <h2 className="text-lg font-semibold mb-4">All Users</h2>
          <div className="overflow-auto max-h-[500px]">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-white">
                <tr className="border-b">
                  <th className="p-2">Name</th>
                  <th className="p-2">Role</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">ID (Roll/Staff)</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-medium">{user.name}</td>
                    <td className="p-2">
                      <span className={`px-2 py-1 rounded text-xs ${
                        user.role === 'admin' ? 'bg-red-100 text-red-800' :
                        user.role === 'faculty' ? 'bg-green-100 text-green-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {user.role.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-2 text-gray-600 text-sm">{user.email}</td>
                    <td className="p-2 text-gray-600 text-sm">
                      {user.role === 'student' ? user.rollNo : user.staffId || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </Layout>
  );
};

export default Users;