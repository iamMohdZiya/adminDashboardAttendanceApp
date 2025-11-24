import { useState, useEffect } from 'react';
import api from '../utils/api';
import Layout from '../components/Layout';
import { FiBook, FiUser, FiLayers, FiPlus, FiHash, FiSearch } from 'react-icons/fi';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [facultyList, setFacultyList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    courseCode: '',
    name: '',
    department: '',
    facultyId: ''
  });

  const fetchData = async () => {
    try {
      const coursesRes = await api.get('/admin/courses');
      setCourses(coursesRes.data);

      const usersRes = await api.get('/admin/users');
      const facultyOnly = usersRes.data.filter(user => user.role === 'faculty');
      setFacultyList(facultyOnly);
    } catch (error) {
      console.error("Error fetching data");
    } finally {
      setLoading(false);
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
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Course Management</h1>
        <p className="text-slate-500 mt-1">Create new subjects and assign faculty members.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* --- LEFT COL: ADD COURSE FORM --- */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-6">
          <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-50">
            <div className="h-10 w-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
              <FiPlus className="text-xl" />
            </div>
            <h2 className="text-lg font-bold text-slate-800">Add New Course</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Course Code */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Course Code</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiHash className="text-slate-400" />
                </div>
                <input 
                  required 
                  type="text" 
                  placeholder="e.g. CS101"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-slate-700 font-medium"
                  value={formData.courseCode} 
                  onChange={e => setFormData({...formData, courseCode: e.target.value})}
                />
              </div>
            </div>

            {/* Course Name */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Course Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiBook className="text-slate-400" />
                </div>
                <input 
                  required 
                  type="text" 
                  placeholder="e.g. Data Structures"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-slate-700"
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>

            {/* Department */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Department</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiLayers className="text-slate-400" />
                </div>
                <input 
                  required 
                  type="text" 
                  placeholder="e.g. MCA, CSE"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-slate-700"
                  value={formData.department} 
                  onChange={e => setFormData({...formData, department: e.target.value})}
                />
              </div>
            </div>
            
            {/* Faculty Dropdown */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Assign Faculty</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiUser className="text-slate-400" />
                </div>
                <select 
                  required 
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-slate-700 appearance-none cursor-pointer"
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
                {/* Custom Chevron Arrow */}
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-500/30 transition-all active:scale-[0.98]">
              Create Course
            </button>
          </form>
        </div>

        {/* --- RIGHT COL: COURSE LIST --- */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h2 className="text-lg font-bold text-slate-800">Existing Courses</h2>
              <div className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200">
                Total: {courses.length}
              </div>
            </div>
            
            <div className="overflow-auto max-h-[600px]">
              {loading ? (
                <div className="p-8 text-center text-slate-400">Loading courses...</div>
              ) : courses.length === 0 ? (
                <div className="p-10 text-center flex flex-col items-center">
                  <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                    <FiBook className="text-3xl text-slate-300" />
                  </div>
                  <h3 className="text-slate-800 font-bold">No Courses Yet</h3>
                  <p className="text-slate-500 text-sm mt-1">Create your first course using the form.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {courses.map(course => (
                    <div key={course._id} className="p-5 hover:bg-indigo-50/30 transition-colors flex flex-col sm:flex-row sm:items-center justify-between group">
                      
                      {/* Course Info */}
                      <div className="flex items-start space-x-4 mb-3 sm:mb-0">
                        <div className="h-12 w-12 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-lg shrink-0 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                          {course.courseCode.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-800 text-base">{course.name}</h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                              {course.courseCode}
                            </span>
                            <span className="text-xs font-medium text-slate-500 flex items-center">
                              <span className="w-1 h-1 rounded-full bg-slate-300 mx-1.5"></span>
                              {course.department}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Faculty Info */}
                      <div className="flex items-center sm:text-right">
                        <div className="mr-3 sm:mr-0 sm:ml-4">
                          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-0.5">Faculty</p>
                          <div className="flex items-center justify-end space-x-2">
                             {course.faculty ? (
                               <>
                                 <span className="text-sm font-semibold text-slate-700">{course.faculty.name}</span>
                                 <div className="h-6 w-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold">
                                   {course.faculty.name.charAt(0)}
                                 </div>
                               </>
                             ) : (
                               <span className="text-sm text-red-400 italic">Unassigned</span>
                             )}
                          </div>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
};

export default Courses;