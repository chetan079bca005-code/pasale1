import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import Login from './pages/Login';
import LandingPage from './pages/LandingPage';
import { useAuth } from './context/AuthContext';
import { useBusinessStore } from './store/businessStore';

// Lazy Components
const BusinessVerification = React.lazy(() => import('./pages/BusinessVerification'));
const UserTypeSelection = React.lazy(() => import('./pages/UserTypeSelection'));
const PersonalProfile = React.lazy(() => import('./pages/PersonalProfile'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Transactions = React.lazy(() => import('./pages/Transactions'));
const Inventory = React.lazy(() => import('./pages/Inventory'));
const Parties = React.lazy(() => import('./pages/Parties'));
const PartyDetail = React.lazy(() => import('./pages/PartyDetail'));
const Reports = React.lazy(() => import('./pages/Reports'));
const Settings = React.lazy(() => import('./pages/Settings'));
const Notifications = React.lazy(() => import('./pages/Notifications'));
const Billing = React.lazy(() => import('./pages/Billing'));

const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/welcome" replace />;
  }
  return <Outlet />;
};

// Route that requires User Type to be selected (Personal or Business)
const UserTypeRoute = () => {
  const userType = useBusinessStore((state) => state.userType);
  if (!userType) {
    return <Navigate to="/user-type" replace />;
  }
  return <Outlet />;
};

// Route that requires Setup to be complete (Verified or Profile Created)
const SetupCompleteRoute = () => {
  const isVerified = useBusinessStore((state) => state.isVerified);
  if (!isVerified) {
    // Determine where to send them based on type
    const userType = useBusinessStore.getState().userType;
    if (userType === 'business') return <Navigate to="/verify-business" replace />;
    if (userType === 'personal') return <Navigate to="/setup-profile" replace />;
    return <Navigate to="/user-type" replace />;
  }
  return <Outlet />;
};

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <Routes>
        {/* 1. Landing Page (Entry Point) */}
        <Route path="/welcome" element={<LandingPage />} />

        {/* 2. Login Page */}
        <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/user-type" replace />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>

          {/* 3. User Type Selection (First step after Login) */}
          <Route path="/user-type" element={<UserTypeSelection />} />

          {/* 4. Setup Pages (Based on Type) */}
          <Route element={<UserTypeRoute />}>
            <Route path="/verify-business" element={<BusinessVerification />} />
            <Route path="/setup-profile" element={<PersonalProfile />} />

            {/* 5. Main Dashboard (Requires Setup Complete) */}
            <Route element={<SetupCompleteRoute />}>
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/parties" element={<Parties />} />
                <Route path="/parties/:id" element={<PartyDetail />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/billing" element={<Billing />} />

                {/* Internal Redirects */}
                <Route path="/" element={<Navigate to="/welcome" replace />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Route>
            </Route>
          </Route>
        </Route>

        {/* Default Root Redirect */}
        <Route path="/" element={<Navigate to="/welcome" replace />} />
      </Routes>
    </React.Suspense>
  );
}

export default App;
