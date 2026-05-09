import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ExpertsListing from './pages/ExpertsListing';
import ExpertDetails from './pages/ExpertDetails';
import MyBookings from './pages/MyBookings';
import Settings from './pages/Settings';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      <Toaster position="top-right" toastOptions={{
        style: {
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(24px)',
          color: '#e1e2eb',
          border: '1px solid rgba(255,255,255,0.2)'
        }
      }} />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="experts" element={<ExpertsListing />} />
          <Route path="experts/:id" element={<ExpertDetails />} />
          <Route path="bookings" element={<MyBookings />} />
          <Route path="sessions" element={<MyBookings />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
