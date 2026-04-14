import { useState } from 'react'
import './App.css'
import SideNav from './components/Sidenav'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import HomePage from './pages/Home'
import ServicesPage from './pages/Servicepage'
import BookingPage from './pages/Servicebook'
import FleetPage from './pages/FleetBook'
import AdminLogin from './components/Adminlogin'
import AdminDashboard from './pages/Admindashboard'
import Toast from './components/Toasts'
import { AnimatePresence, motion } from 'framer-motion'
import { useRef } from 'react'

function App() {
  const [adminIn, setAdminIn] = useState(false);
  const [toasts, setToasts] = useState([]);
  const ref = useRef(0);
  const location = useLocation();

  const addToast = (t) => {
    const id = ++ref.current;
    setToasts((p) => [...p, { ...t, id }]);
    setTimeout(() => setToasts((p) => p.filter((x) => x.id !== id)), 4000);
  };

  const removeToast = (id) => setToasts((p) => p.filter((x) => x.id !== id));

  return (
    <div className="font-sans" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <SideNav />

      <div className="md:ml-14 transition-all duration-300">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/book-now" element={<BookingPage addToast={addToast} />} />
              <Route path="/fleet-booking" element={<FleetPage addToast={addToast} />} />

              <Route
                path="/admin"
                element={
                  adminIn ? (
                    <AdminDashboard onLogout={() => setAdminIn(false)} addToast={addToast} />
                  ) : (
                    <AdminLogin onLogin={() => setAdminIn(true)} />
                  )
                }
              />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </div>

      <Toast toasts={toasts} remove={removeToast} />
    </div>
  );
}

export default App
