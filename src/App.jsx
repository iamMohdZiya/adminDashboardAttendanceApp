import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Rooms from './pages/Room';    
import Courses from './pages/Course'; 
import Users from './pages/Users';
import Reports from './pages/Reports';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
       {/* <Route path="/rooms" element={<Rooms />} />       <-- Add Route */}
        <Route path="/courses" element={<Courses />} />  {/* <-- Add Route */}
        <Route path="/users" element={<Users />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </Router>
  );
}

export default App;