import { useState, useEffect } from 'react';
import api from '../utils/api';
import Layout from '../components/Layout';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [facultyList, setFacultyList] = useState([]); // Store list of faculty
  const [formData, setFormData] = useState({
    courseCode: '',
    name: '',
    department: '',
    facultyId: '' // This will store the Mongoose ObjectId
  });

  // Fetch both Courses and Users (to find Faculty)
  const fetchData = async () => {
    try {
      const coursesRes = await api.get('/admin/courses');
      setCourses(coursesRes.data);

      const usersRes = await api.get('/admin/users');
      // Filter only users who are 'faculty'
      const facultyOnly = usersRes.data.filter(user => user.role === 'faculty');
      setFacultyList(facultyOnly);
    } catch (error) {
      console.error("Error fetching data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/courses', formData);
      alert('Course Added Successfully');
      setFormData({ courseCode: '', name: '', department: '', facultyId: '' });
      fetchData();
    } catch (error) {
      alert('Error adding course');
    }
  };

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Course Management</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* ADD COURSE FORM */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold mb-4">Add Course</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm text-gray-600">Course Code</label>
              <input required type="text" className="w-full border p-2 rounded"
                value={formData.courseCode} onChange={e => setFormData({...formData, courseCode: e.target.value})}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm text-gray-600">Course Name</label>
              <input required type="text" className="w-full border p-2 rounded"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm text-gray-600">Department</label>
              <input required type="text" className="w-full border p-2 rounded" placeholder="e.g. MCA, CSE"
                value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})}
              />
            </div>
            
            {/* NEW: DROPDOWN FOR FACULTY */}
            <div className="mb-4">
              <label className="block text-sm text-gray-600">Assign Faculty</label>
              <select 
                required 
                className="w-full border p-2 rounded bg-white"
                value={formData.facultyId} 
                onChange={e => setFormData({...formData, facultyId: e.target.value})}
              >
                <option value="">-- Select Faculty --</option>
                {facultyList.map(fac => (
                  <option key={fac._id} value={fac._id}>
                    {fac.name} ({fac.staffId || 'No ID'})
                  </option>
                ))}
              </select>
            </div>

            <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Add Course</button>
          </form>
        </div>

        {/* COURSE LIST */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold mb-4">Course List</h2>
          <div className="overflow-auto max-h-[500px]">
            <ul>
              {courses.map(course => (
                <li key={course._id} className="border-b p-3 flex justify-between items-center">
                  <div>
                    <span className="font-bold block">{course.courseCode}</span>
                    <span className="text-sm">{course.name}</span>
                  </div>
                  <div className="text-right text-sm text-gray-500">
                    <span className="block px-2 py-1 bg-gray-100 rounded text-xs mb-1">
                      {course.department}
                    </span>
                    {course.faculty ? course.faculty.name : 'Unassigned'}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Courses;