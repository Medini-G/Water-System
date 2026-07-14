import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ErrorBoundary from './components/ErrorBoundary';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import LeakDetection from './pages/LeakDetection';
import AdminDashboard from './pages/AdminDashboard';
import Notifications from './pages/Notifications';
import UserAlerts from './pages/UserAlerts';
import AutoAlertMonitor from './pages/AutoAlertMonitor';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Test from './pages/Test';
import PrivateRoute from './components/PrivateRoute';

// API Base URL - configure here for easy management
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/test" element={<Test />} />
            <Route path="/login" element={<Login />} />
            <Route path="/" element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }>
              <Route index element={<Dashboard />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="leak-detection" element={<LeakDetection />} />
              <Route path="admin" element={<AdminDashboard />} />
              <Route path="notifications" element={<Notifications />} />
              <Route path="alerts" element={<UserAlerts />} />
              <Route path="auto-alerts" element={<AutoAlertMonitor />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
