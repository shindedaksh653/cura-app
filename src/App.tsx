import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import DoctorSearch from './pages/DoctorSearch';
import DoctorProfile from './pages/DoctorProfile';
import BookAppointment from './pages/BookAppointment';
import CuraAI from './pages/CuraAI';
import HealthVault from './pages/HealthVault';
import SOS from './pages/SOS';
import Medicines from './pages/Medicines';
import PatientProfile from './pages/PatientProfile';
import ConsultationRoom from './pages/ConsultationRoom';
import Notifications from './pages/Notifications';
import UploadReport from './pages/UploadReport';
import Appointments from './pages/Appointments';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/patient-dashboard" element={<PatientDashboard />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/doctors" element={<DoctorSearch />} />
          <Route path="/doctor/:id" element={<DoctorProfile />} />
          <Route path="/book-appointment/:id" element={<BookAppointment />} />
          <Route path="/cura-ai" element={<CuraAI />} />
          <Route path="/health-vault" element={<HealthVault />} />
          <Route path="/sos" element={<SOS />} />
          <Route path="/medicines" element={<Medicines />} />
          <Route path="/profile" element={<PatientProfile />} />
          <Route path="/consultation" element={<ConsultationRoom />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/upload-report" element={<UploadReport />} />
          <Route path="/appointments" element={<Appointments />} />
          {/* Fallback alias redirect for /records to Health Vault or Upload */}
          <Route path="/records" element={<HealthVault />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}