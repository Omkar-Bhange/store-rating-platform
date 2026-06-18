import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Layout from '../components/layout/Layout';
import Loader from '../components/common/Loader';

// Lazy load pages for better performance
const Login = lazy(() => import('../pages/Auth/Login'));
const Signup = lazy(() => import('../pages/Auth/Signup'));
//const ForgotPassword = lazy(() => import('../pages/Auth/ForgotPassword'));
//const ResetPassword = lazy(() => import('../pages/Auth/ResetPassword'));
const NotFound = lazy(() => import('../pages/NotFound'));

// Admin pages
const AdminDashboard = lazy(() => import('../pages/Admin/Dashboard'));
const AdminUsers = lazy(() => import('../pages/Admin/Users'));
const AdminStores = lazy(() => import('../pages/Admin/Stores'));
const AdminProfile = lazy(() => import('../pages/Admin/Profile'));
const AdminRatings = lazy(() => import('../pages/Admin/Ratings'));
//const AdminAnalytics = lazy(() => import('../pages/Admin/Analytics'));
//const AdminSettings = lazy(() => import('../pages/Admin/Settings'));

// User pages
const UserDashboard = lazy(() => import('../pages/User/Dashboard'));
const UserStores = lazy(() => import('../pages/User/Stores'));
const UserProfile = lazy(() => import('../pages/User/Profile'));
//const UserRatings = lazy(() => import('../pages/User/Ratings'));
//const UserFavorites = lazy(() => import('../pages/User/Favorites'));
//const UserReviews = lazy(() => import('../pages/User/Reviews'));
//const UserHistory = lazy(() => import('../pages/User/History'));
//const UserSettings = lazy(() => import('../pages/User/Settings'));

// Owner pages
const OwnerDashboard = lazy(() => import('../pages/Owner/Dashboard'));
const OwnerStore = lazy(() => import('../pages/Owner/Store'));
const OwnerRatings = lazy(() => import('../pages/Owner/Ratings'));
//const OwnerReviews = lazy(() => import('../pages/Owner/Reviews'));
//const OwnerOrders = lazy(() => import('../pages/Owner/Orders'));
//const OwnerProducts = lazy(() => import('../pages/Owner/Products'));
//const OwnerCalendar = lazy(() => import('../pages/Owner/Calendar'));
const OwnerProfile = lazy(() => import('../pages/Owner/Profile'));
//const OwnerSettings = lazy(() => import('../pages/Owner/Settings'));

// Route Guard Components
const AuthGuard = ({ children, redirectTo = '/login' }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader type="ripple" size="lg" label="Loading..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  return children;
};

const RoleGuard = ({ children, allowedRoles, redirectTo = '/' }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader type="ripple" size="lg" label="Loading..." />
      </div>
    );
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to={redirectTo} replace />;
  }

  return children;
};

// Public Route wrapper (redirects to dashboard if already authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader type="ripple" size="lg" label="Loading..." />
      </div>
    );
  }

  if (isAuthenticated) {
    const from = location.state?.from?.pathname || '/';
    if (from.startsWith('/login') || from.startsWith('/signup')) {
      // Redirect based on role
      const role = user?.role;
      if (role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />;
      if (role === 'OWNER') return <Navigate to="/owner/dashboard" replace />;
      if (role === 'USER') {
  return <Navigate to="/user/dashboard" replace />;
}

return <Navigate to="/login" replace />;
    }
    return <Navigate to={from} replace />;
  }

  return children;
};

// Component for role-based dashboard redirect
const RoleBasedRedirect = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <Loader type="ripple" size="lg" />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

const role = user?.role?.toLowerCase();

switch (role) {
  case "admin":
    return <Navigate to="/admin/dashboard" replace />;

  case "owner":
    return <Navigate to="/owner/dashboard" replace />;

  case "user":
    return <Navigate to="/user/dashboard" replace />;

  default:
    return <Navigate to="/login" replace />;
}
};

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <Loader type="dots" size="lg" label="Loading page..." />
  </div>
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />
        {/* <Route
          path="/forgot-password"
          element={
            <PublicRoute>
              <ForgotPassword />
            </PublicRoute>
          }
        /> */}
        {/* <Route
          path="/reset-password/:token"
          element={
            <PublicRoute>
              <ResetPassword />
            </PublicRoute>
          }
        /> */}

        {/* Root Redirect */}
        <Route path="/" element={<RoleBasedRedirect />} />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <AuthGuard>
             <RoleGuard allowedRoles={['ADMIN']}>
                <Layout />
              </RoleGuard>
            </AuthGuard>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="stores" element={<AdminStores />} />
          <Route path="ratings" element={<AdminRatings />} />
          {/* <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="analytics/:section" element={<AdminAnalytics />} /> */}
           <Route path="profile" element={<AdminProfile />} />
         {/* <Route path="settings" element={<AdminSettings />} />
          <Route path="settings/:section" element={<AdminSettings />} /> */}
        </Route>

        {/* User Routes */}
        <Route
          path="/user"
          element={
            <AuthGuard>
              <RoleGuard allowedRoles={['USER']}>
                <Layout />
              </RoleGuard>
            </AuthGuard>
          }
        >
          <Route index element={<Navigate to="/user/dashboard" replace />} />
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="stores" element={<UserStores />} />
          <Route path="profile" element={<UserProfile />} />
          {/* <Route path="ratings" element={<UserRatings />} /> */}
          {/* <Route path="favorites" element={<UserFavorites />} /> */}
          {/* <Route path="reviews" element={<UserReviews />} /> */}
          {/* <Route path="history" element={<UserHistory />} /> */}
          {/* <Route path="settings" element={<UserSettings />} /> */}
          {/* <Route path="settings/:section" element={<UserSettings />} /> */}
        </Route>

        {/* Owner Routes */}
        <Route
          path="/owner"
          element={
            <AuthGuard>
              <RoleGuard allowedRoles={['OWNER']}>
                <Layout />
              </RoleGuard>
            </AuthGuard>
          }
        >
          <Route index element={<Navigate to="/owner/dashboard" replace />} />
          <Route path="dashboard" element={<OwnerDashboard />} />
          <Route path="store" element={<OwnerStore />} />
          <Route path="store/:section" element={<OwnerStore />} />
          <Route path="ratings" element={<OwnerRatings />} />
          {/* <Route path="reviews" element={<OwnerReviews />} /> */}
          {/* <Route path="orders" element={<OwnerOrders />} /> */}
          {/* <Route path="products" element={<OwnerProducts />} /> */}
          {/* <Route path="calendar" element={<OwnerCalendar />} /> */}
          <Route path="profile" element={<OwnerProfile />} />
          {/* <Route path="settings" element={<OwnerSettings />} /> */}
          {/* <Route path="settings/:section" element={<OwnerSettings />} /> */}
        </Route>

        {/* 404 Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;