import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { App as CapApp } from '@capacitor/app';

import Layout from './components/Layout';

import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import OnboardingPage from './pages/OnboardingPage';
import QuizPage from './pages/QuizPage';
import AnalysisPage from './pages/AnalysisPage';
import ChatPage from './pages/ChatPage';
import HistoryPage from './pages/HistoryPage';
import EthicalPage from './pages/EthicalPage';
import ShortsPage from './pages/ShortsPage';
import FaceScanPage from './pages/FaceScanPage';
import FoodScanPage from './pages/FoodScanPage';
import ProfilePage from './pages/ProfilePage';
import ParentalControlsPage from './pages/ParentalControlsPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';

const AnimatedRoutes = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Handle Android Back Button
  useEffect(() => {
    const backListener = CapApp.addListener('backButton', ({ canGoBack }) => {
      if (canGoBack) {
        navigate(-1);
      } else {
        CapApp.exitApp();
      }
    });

    return () => {
      backListener.then(l => l.remove());
    };
  }, [navigate]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/analysis" element={<AnalysisPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/ethical" element={<EthicalPage />} />
          <Route path="/shorts" element={<ShortsPage />} />
          <Route path="/facescan" element={<FaceScanPage />} />
          <Route path="/foodscan" element={<FoodScanPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/parental-controls" element={<ParentalControlsPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

import { AuthProvider } from './context/AuthContext';
import { UserProvider } from './context/UserContext';

function App() {
  return (
    <AuthProvider>
      <UserProvider>
        <Router>
          <AnimatedRoutes />
        </Router>
      </UserProvider>
    </AuthProvider>
  );
}

export default App;
