import { useState, useEffect } from 'react';
import api from '../utils/api';
import Layout from '../components/Layout';
import { FiFilter, FiDownload, FiCalendar, FiBook, FiLayers, FiSearch } from 'react-icons/fi';

const Reports = () => {
  // State for raw data
  const [allCourses, setAllCourses] = useState([]);
  
  // State for filters
  const [departments, setDepartments] = useState([]);
  const [selectedDept, setSelectedDept] = useState('');
  const [filteredCourses, setFilteredCourses] = useState([]);
  
  // State for form
  const [selectedCourse, setSelectedCourse] = useState('');
  const [dates, setDates] = useState({ start: '', end: '' });
  
  // State for results
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);

  // 1. Fetch all courses on load
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await api.get('/admin/courses');
        setAllCourses(data);

        // Extract unique departments from courses
        const uniqueDepts = [...new Set(data.map(c => c.department).filter(Boolean))];
        setDepartments(uniqueDepts);
      } catch (err) {
        console.error("Failed to load courses");
      }
    };
    fetchCourses();
  }, []);

  // 2. Filter courses when Department changes
  useEffect(() => {
    if (selectedDept) {
      const relevant = allCourses.filter(c => c.department === selectedDept);
      setFilteredCourses(relevant);
      setSelectedCourse(''); // Reset course selection
    } else {
      setFilteredCourses([]);
    }
  }, [selectedDept, allCourses]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!selectedCourse || !dates.start || !dates.end) {
      alert("Please select a course and date range");
      return;
    }
    
    setLoading(true);
    try {
      const { data } = await api.get('/admin/report', {
        params: {
          courseId: selectedCourse,
          startDate: dates.start,
          endDate: dates.end
        }
      });
      setReportData(data);
    } catch (error) {
      alert("Error fetching report");
    } finally {
      setLoading(false);
    }
  };

  const downloadCSV = () => {
    if (reportData.length === 0) return;

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Date,Course,Student Name,Roll No,Status,Confidence Score\n";
    
    reportData.forEach(row => {
      const date = new Date(row.createdAt).toLocaleDateString();
      // Safety check in case course data is missing in population
      const courseCode = row.session?.course?.courseCode || 'N/A';
      const rowString = `${date},${courseCode},${row.student?.name},${row.student?.rollNo},${row.status},${row.confidenceScore}%`;
      csvContent += rowString + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `attendance_report_${dates.start}.csv`);
    document.body.appendChild(link);
    link.click();
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Attendance Reports</h1>
        <p className="text-slate-500 mt-1">Generate detailed attendance logs filtered by department and course.</p>
      </div>
      
      {/* --- FILTERS SECTION --- */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
        <div className="flex items-center space-x-2 mb-6 pb-4 border-b border-slate-50">
          <div className="h-8 w-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
            <FiFilter />
          </div>
          <h2 className="text-lg font-bold text-slate-800">Report Configuration</h2>
        </div>

        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
          
          {/* 1. Select Department */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">1. Department</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><FiLayers className="text-slate-400"/></div>
              <select 
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white outline-none text-slate-700 appearance-none cursor-pointer"
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
              >
                <option value="">-- Select Dept --</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>

          {/* 2. Select Course (Dependent) */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">2. Course</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><FiBook className="text-slate-400"/></div>
              <select 
                disabled={!selectedDept}
                className={`w-full pl-10 pr-4 py-3 border rounded-xl outline-none appearance-none cursor-pointer
                  ${!selectedDept ? 'bg-slate-100 text-slate-400 border-slate-100 cursor-not-allowed' : 'bg-slate-50 border-slate-200 text-slate-700 focus:border-indigo-500 focus:bg-white'}`}
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
              >
                <option value="">-- Select Course --</option>
                {filteredCourses.map(c => (
                  <option key={c._id} value={c._id}>{c.courseCode} - {c.name}</option>
                ))}
              </select>
            </div>
          </div>
          
          {/* 3. Start Date */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Start Date</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><FiCalendar className="text-slate-400"/></div>
              <input 
                type="date" 
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white outline-none text-slate-700"
                value={dates.start}
                onChange={(e) => setDates({...dates, start: e.target.value})} 
              />
            </div>
          </div>

          {/* 4. End Date & Button */}
          <div className="flex space-x-2">
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">End Date</label>
              <input 
                type="date" 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white outline-none text-slate-700"
                value={dates.end}
                onChange={(e) => setDates({...dates, end: e.target.value})} 
              />
            </div>
            <button className="h-[50px] px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 transition-all active:scale-[0.98] self-end mb-[1px]">
              {loading ? '...' : 'Go'}
            </button>
          </div>

        </form>
      </div>

      {/* --- RESULTS SECTION --- */}
      {reportData.length > 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-fade-in-up">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Report Results</h2>
              <p className="text-xs text-slate-500 mt-1">Found {reportData.length} records</p>
            </div>
            <button 
              onClick={downloadCSV}
              className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg text-sm font-bold shadow-md shadow-emerald-500/20 transition-all"
            >
              <FiDownload />
              <span>Export CSV</span>
            </button>
          </div>

          <div className="overflow-auto max-h-[600px]">
            <table className="w-full text-left border-collapse">
              <thead className="bg-white sticky top-0 shadow-sm z-10">
                <tr>
                  <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider bg-slate-50">Date</th>
                  <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider bg-slate-50">Student Details</th>
                  <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider bg-slate-50">Roll No</th>
                  <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider bg-slate-50">Status</th>
                  <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider bg-slate-50">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reportData.map((record) => (
                  <tr key={record._id} className="hover:bg-indigo-50/30 transition-colors">
                    <td className="p-4 text-sm font-medium text-slate-700">
                      {new Date(record.createdAt).toLocaleDateString()} <br/>
                      <span className="text-xs text-slate-400 font-normal">{new Date(record.createdAt).toLocaleTimeString()}</span>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-slate-700">{record.student?.name}</div>
                      <div className="text-xs text-slate-400">{record.student?.email}</div>
                    </td>
                    <td className="p-4 text-sm font-mono text-slate-600">
                      {record.student?.rollNo}
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold
                        ${record.status === 'Present' 
                          ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' 
                          : 'bg-rose-100 text-rose-700 border border-rose-200'}`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${record.confidenceScore > 80 ? 'bg-emerald-500' : 'bg-amber-500'}`} 
                            style={{ width: `${record.confidenceScore}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-bold text-slate-500">{record.confidenceScore}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-2xl border border-slate-100 border-dashed p-12 flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
             <FiSearch className="text-3xl text-slate-300" />
          </div>
          <h3 className="text-slate-800 font-bold text-lg">No Reports Generated</h3>
          <p className="text-slate-500 mt-2 max-w-sm">Select a department, course, and date range above to view attendance records.</p>
        </div>
      )}
    </Layout>
  );
};

export default Reports;