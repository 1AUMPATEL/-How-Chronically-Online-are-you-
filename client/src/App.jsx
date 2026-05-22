import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import useAuthStore from './store/useAuthStore';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import LoadingSpinner from './components/LoadingSpinner';
import CyberParticles from './components/CyberParticles';

// Lazy loaded pages for performance code-splitting
const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Quiz = lazy(() => import('./pages/Quiz'));
const Result = lazy(() => import('./pages/Result'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Leaderboard = lazy(() => import('./pages/Leaderboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Animated routes wrapper to let AnimatePresence evaluate keys on location path changes
function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/result" element={<Result />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
        
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const { checkAuth, isLoading } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neon-dark">
        <LoadingSpinner text="Initializing System..." />
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col relative select-none">
        {/* Global Floating Cyber Particles Canvas */}
        <CyberParticles />

        <Toaster 
          position="top-center" 
          toastOptions={{
            style: {
              background: 'rgba(5, 5, 8, 0.85)',
              color: '#fff',
              border: '1px solid rgba(176,38,255,0.3)',
              backdropFilter: 'blur(15px)',
              fontFamily: 'Fira Code, monospace',
              fontSize: '14px',
              boxShadow: '0 0 15px rgba(176, 38, 255, 0.15)'
            },
            success: {
              iconTheme: { primary: '#39ff14', secondary: '#0a0a0f' }
            },
            error: {
              iconTheme: { primary: '#ff00aa', secondary: '#fff' }
            }
          }}
        />

        <Navbar />

        {/* Suspense wrapper with optimized loader */}
        <main className="flex-grow pt-16 flex flex-col relative z-10">
          <Suspense fallback={
            <div className="flex-grow flex items-center justify-center min-h-[80vh]">
              <LoadingSpinner text="Loading Core Matrix..." />
            </div>
          }>
            <AppRoutes />
          </Suspense>
        </main>
      </div>
    </Router>
  );
}

export default App;
