import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { ThemeProvider } from './hooks/useTheme';

// Pages
import Home from './pages/Home';
import FindTechnician from './pages/FindTechnician';
import TechnicianProfile from './pages/TechnicianProfile';
import BookingFlow from './pages/BookingFlow';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import LoginRegister from './pages/LoginRegister';
import About from './pages/About';
import Contact from './pages/Contact';
import AppLayout from './components/layout/AppLayout';

function PrivateRoute({ children, adminOnly = false }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'rgba(5, 13, 26, 0.95)',
                border: '1px solid rgba(0, 212, 255, 0.3)',
                color: '#fff',
                backdropFilter: 'blur(20px)',
                fontFamily: 'DM Sans, sans-serif',
              },
            }}
          />
          <Routes>
            <Route path="/auth" element={<LoginRegister />} />
            <Route path="/" element={<AppLayout />}>
              <Route index element={<Home />} />
              <Route path="find" element={<FindTechnician />} />
              <Route path="technician/:id" element={<TechnicianProfile />} />
              <Route path="book/:id" element={
                <PrivateRoute><BookingFlow /></PrivateRoute>
              } />
              <Route path="dashboard" element={
                <PrivateRoute><Dashboard /></PrivateRoute>
              } />
              <Route path="admin" element={
                <PrivateRoute adminOnly><AdminPanel /></PrivateRoute>
              } />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
            </Route>
          </Routes>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}