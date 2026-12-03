import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './Home';
import Services from './Services';
import ServiceDetails from './ServiceDetails';
import About from './About';
import Trade from './Trading';
import AdminLogin from './admin/AdminLogin';
import Admin from './admin/Admin';
import AdminUsers from './admin/AdminUsers';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<><Navbar /><Home /></>} />
        <Route path="/about" element={<><Navbar /><About /></>} />
        <Route path="/services" element={<><Navbar /><Services /></>} />
        <Route path="/services/:id" element={<><Navbar /><ServiceDetails /></>} />
        <Route path="/trade" element={<><Navbar /><Trade /></>} />
        
        {/* Admin Routes (No Navbar) */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<Admin />} />
        <Route path="/admin/users" element={<AdminUsers />} />
      </Routes>
    </Router>
  );
}

export default App;