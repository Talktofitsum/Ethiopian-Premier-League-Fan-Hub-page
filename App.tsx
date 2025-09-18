
import React from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';

// User Pages
import DashboardPage from './pages/DashboardPage';
import LandingPage from './pages/LandingPage';
import SubscriptionPage from './pages/SubscriptionPage';
import ClubSelectionPage from './pages/ClubSelectionPage';
import RegistrationPage from './pages/RegistrationPage';
import MembershipPage from './pages/MembershipPage';
import TicketsPage from './pages/TicketsPage';
import DonationPage from './pages/DonationPage';
import BettingPage from './pages/BettingPage';
import ClubNewsPage from './pages/ClubNewsPage';
import Header from './components/Header';
import Footer from './components/Footer';

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminClubsPage from './pages/admin/AdminClubsPage';
import AdminMatchesPage from './pages/admin/AdminMatchesPage';
import AdminLayout from './components/admin/AdminLayout';


const App: React.FC = () => {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
};

// Protect Admin routes
const AdminRoutes = () => {
  const { isAdmin } = useAppContext();
  return isAdmin ? <Outlet /> : <Navigate to="/admin/login" />;
}

// Layout for regular user pages
const UserLayout = () => {
  const { user } = useAppContext();
  return (
    <div className="min-h-screen flex flex-col bg-gray-900 font-sans">
        {user && <Header />}
        <main className="flex-grow container mx-auto px-4 py-8">
          <Outlet />
        </main>
        <Footer />
      </div>
  )
}

const MainApp: React.FC = () => {
  const { user } = useAppContext();

  return (
    <HashRouter>
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route element={<AdminRoutes />}>
          <Route path="/admin/*" element={
            <AdminLayout>
              <Routes>
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="clubs" element={<AdminClubsPage />} />
                <Route path="matches" element={<AdminMatchesPage />} />
              </Routes>
            </AdminLayout>
          } />
        </Route>
        
        {/* User Routes */}
        <Route element={<UserLayout />}>
          <Route path="/" element={!user ? <LandingPage /> : <Navigate to="/dashboard" />} />
          <Route path="/subscribe" element={!user ? <SubscriptionPage /> : <Navigate to="/dashboard" />} />
          <Route path="/select-club" element={!user ? <ClubSelectionPage /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!user ? <RegistrationPage /> : <Navigate to="/dashboard" />} />
          
          <Route path="/dashboard" element={user ? <DashboardPage /> : <Navigate to="/" />} />
          <Route path="/membership" element={user ? <MembershipPage /> : <Navigate to="/" />} />
          <Route path="/tickets" element={user ? <TicketsPage /> : <Navigate to="/" />} />
          <Route path="/donate" element={user ? <DonationPage /> : <Navigate to="/" />} />
          <Route path="/betting" element={user ? <BettingPage /> : <Navigate to="/" />} />
          <Route path="/news" element={user ? <ClubNewsPage /> : <Navigate to="/" />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
