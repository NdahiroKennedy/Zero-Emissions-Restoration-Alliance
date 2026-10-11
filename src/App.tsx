import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FocusAreaDetails from './pages/FocusAreaDetails';
import GetInvolvedPage from './pages/GetInvolvedPage';
import ContactPage from './pages/ContactPage';
import PlaceholderPage from './pages/PlaceholderPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import RequireAuth from './components/RequireAuth';
import AdminGuard from './components/admin/AdminGuard';
import AdminShell from './components/admin/AdminShell';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminVolunteersPage from './pages/admin/AdminVolunteersPage';
import AdminScoresPage from './pages/admin/AdminScoresPage';
import AdminProjectsPage from './pages/admin/AdminProjectsPage';
import AdminSafarisPage from './pages/admin/AdminSafarisPage';
import AdminGuidesPage from './pages/admin/AdminGuidesPage';
import AdminTourismPage from './pages/admin/AdminTourismPage';
import TourismPage from './pages/TourismPage';
import { AuthProvider } from './context/AuthContext';

// The admin console has its own sidebar/topbar chrome, so the public
// marketing footer (newsletter signup, program links, etc.) doesn't belong
// underneath it. The header stays for consistent nav + sign-out.
const SiteFooter: React.FC = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;
  return <Footer />;
};

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(
    () => document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = savedTheme === 'dark' || (!savedTheme && systemPrefersDark);

    setIsDarkMode(shouldUseDark);
    document.documentElement.classList.toggle('dark', shouldUseDark);
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !isDarkMode;
    document.documentElement.classList.toggle('dark', nextIsDark);
    localStorage.setItem('theme', nextIsDark ? 'dark' : 'light');
    setIsDarkMode(nextIsDark);
  };

  return (
    <AuthProvider>
      <Router>
        <div className="bg-deep-green text-soft-beige font-sans min-h-screen flex flex-col justify-between transition-colors duration-300">
          <Header toggleTheme={toggleTheme} isDarkMode={isDarkMode} />

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/focus-areas" element={<FocusAreaDetails />} />
              <Route path="/get-involved" element={<GetInvolvedPage />} />
              <Route path="/tourism" element={<TourismPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/profile" element={<RequireAuth><ProfilePage /></RequireAuth>} />

              <Route
                path="/admin"
                element={
                  <AdminGuard>
                    <AdminShell />
                  </AdminGuard>
                }
              >
                <Route index element={<AdminDashboardPage />} />
                <Route path="bookings" element={<AdminBookingsPage />} />
                <Route path="volunteers" element={<AdminVolunteersPage />} />
                <Route path="scores" element={<AdminScoresPage />} />
                <Route path="projects" element={<AdminProjectsPage />} />
                <Route path="safaris" element={<AdminSafarisPage />} />
                <Route path="tourism" element={<AdminTourismPage />} />
                <Route path="guides" element={<AdminGuidesPage />} />
              </Route>

              <Route path="*" element={<PlaceholderPage />} />
            </Routes>
          </main>

          <SiteFooter />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
