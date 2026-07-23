import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import Skeleton from '../components/ui/Skeleton';
import { ROLES } from '../utils/constants';

/* ========================================
   Lazy-loaded Page Imports
   ======================================== */

// Public pages
const Landing = lazy(() => import('../pages/Landing'));
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const NotFound = lazy(() => import('../pages/NotFound'));

// Donor pages
const DonorDashboard = lazy(() => import('../pages/donor/DonorDashboard'));
const NewDonation = lazy(() => import('../pages/donor/NewDonation'));
const DonationHistory = lazy(() => import('../pages/donor/DonationHistory'));
const ScheduledDonations = lazy(() => import('../pages/donor/ScheduledDonations'));
const DonorAnalytics = lazy(() => import('../pages/donor/DonorAnalytics'));
const DonorProfile = lazy(() => import('../pages/donor/DonorProfile'));

// NGO pages
const NgoDashboard = lazy(() => import('../pages/ngo/NgoDashboard'));
const AvailableDonations = lazy(() => import('../pages/ngo/AvailableDonations'));
const AcceptedDonations = lazy(() => import('../pages/ngo/AcceptedDonations'));
const CompletedDonations = lazy(() => import('../pages/ngo/CompletedDonations'));
const NgoAnalytics = lazy(() => import('../pages/ngo/NgoAnalytics'));
const NgoProfile = lazy(() => import('../pages/ngo/NgoProfile'));

// Admin pages
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const VerifyNgos = lazy(() => import('../pages/admin/VerifyNgos'));
const ManageUsers = lazy(() => import('../pages/admin/ManageUsers'));
const AllDonations = lazy(() => import('../pages/admin/AllDonations'));
const PlatformAnalytics = lazy(() => import('../pages/admin/PlatformAnalytics'));
const MLPerformance = lazy(() => import('../pages/admin/MLPerformance'));

/* ========================================
   Loading Fallback
   ======================================== */
const LoadingFallback = () => (
  <div className="flex h-screen w-full items-center justify-center bg-bg p-8">
    <div className="w-full max-w-2xl space-y-4">
      <Skeleton variant="text" width="60%" height="40px" />
      <Skeleton variant="card" height="200px" />
      <Skeleton variant="text" width="80%" height="20px" />
      <Skeleton variant="text" width="40%" height="20px" />
    </div>
  </div>
);

/* ========================================
   Application Router
   ======================================== */
const AppRouter = () => {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Donor Routes */}
        <Route path="/donor/*" element={<ProtectedRoute role={ROLES.DONOR} />}>
          <Route path="dashboard" element={<DonorDashboard />} />
          <Route path="new-donation" element={<NewDonation />} />
          <Route path="donations" element={<DonationHistory />} />
          <Route path="scheduled" element={<ScheduledDonations />} />
          <Route path="analytics" element={<DonorAnalytics />} />
          <Route path="profile" element={<DonorProfile />} />
        </Route>

        {/* NGO Routes */}
        <Route path="/ngo/*" element={<ProtectedRoute role={ROLES.NGO} />}>
          <Route path="dashboard" element={<NgoDashboard />} />
          <Route path="available" element={<AvailableDonations />} />
          <Route path="accepted" element={<AcceptedDonations />} />
          <Route path="completed" element={<CompletedDonations />} />
          <Route path="analytics" element={<NgoAnalytics />} />
          <Route path="profile" element={<NgoProfile />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/*" element={<ProtectedRoute role={ROLES.ADMIN} />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="verify-ngos" element={<VerifyNgos />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="donations" element={<AllDonations />} />
          <Route path="analytics" element={<PlatformAnalytics />} />
          <Route path="ml-performance" element={<MLPerformance />} />
        </Route>

        {/* 404 Catch-All */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRouter;
