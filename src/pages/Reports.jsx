import { useState, useEffect } from 'react';
import api from '../utils/api';
import Layout from '../components/Layout';

const Reports = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [dates, setDates] = useState({ start: '', end: '' });
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch courses for the dropdown
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await api.get('/admin/courses');
        setCourses(data);
      } catch (err) {
        console.error("Failed to load courses");
      }
    };
    fetchCourses();
  }, []);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!selectedCourse || !dates.start || !dates.end) {
      alert("Please select course and dates");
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
    }
    setLoading(false);
  };

  const downloadCSV = () => {
    // Simple CSV export logic
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Date,Course,Student Name,Roll No,Status,Confidence\n";
    
    reportData.forEach(row => {
      const date = new Date(row.createdAt).toLocaleDateString();
      const rowString = `${date},${row.session.course.courseCode},${row.student.name},${row.student.rollNo},${row.status},${row.confidenceScore}%`;
      csvContent += rowString + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "attendance_report.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Attendance Reports</h1>
      
      {/* Controls */}
      <div className="bg-white p-6 rounded shadow mb-8">
        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Select Course</label>
            <select 
              className="w-full border p-2 rounded"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
            >
              <option value="">-- Choose Course --</option>
              {courses.map(c => (
                <option key={c._id} value={c._id}>{c.courseCode} - {c.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">Start Date</label>
            <input 
              type="date" 
              className="w-full border p-2 rounded"
              value={dates.start}
              onChange={(e) => setDates({...dates, start: e.target.value})} 
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">End Date</label>
            <input 
              type="date" 
              className="w-full border p-2 rounded"
              value={dates.end}
              onChange={(e) => setDates({...dates, end: e.target.value})} 
            />
          </div>

          <button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-semibold">
            {loading ? 'Generating...' : 'Generate Report'}
          </button>
        </form>
      </div>

      {/* Results Table */}
      {reportData.length > 0 && (
        <div className="bg-white p-6 rounded shadow">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Results ({reportData.length} records)</h2>
            <button 
              onClick={downloadCSV}
              className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700"
            >
              Download CSV
            </button>
          </div>

          <div className="overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b">
                  <th className="p-3">Date</th>
                  <th className="p-3">Student</th>
                  <th className="p-3">Roll No</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Score</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((record) => (
                  <tr key={record._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{new Date(record.createdAt).toLocaleDateString()}</td>
                    <td className="p-3 font-medium">{record.student?.name}</td>
                    <td className="p-3 text-gray-500">{record.student?.rollNo}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        record.status === 'Present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="p-3 text-sm">{record.confidenceScore}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Reports;