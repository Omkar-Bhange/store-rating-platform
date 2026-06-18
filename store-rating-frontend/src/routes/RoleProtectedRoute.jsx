import PropTypes from "prop-types";
import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

import { getDashboardRoute } from "../constants/routes";

const LoadingScreen = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
      <div className="text-center">
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 1,
            ease: "linear",
          }}
          className="mx-auto h-14 w-14 rounded-full border-4 border-indigo-500 border-t-transparent"
        />

        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          Verifying permissions...
        </p>
      </div>
    </div>
  );
};

const AccessDenied = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="max-w-md rounded-3xl border border-red-200 bg-white p-8 text-center shadow-xl dark:border-red-900 dark:bg-slate-900">
        <h2 className="mb-3 text-2xl font-bold text-red-600">
          Access Denied
        </h2>

        <p className="text-slate-600 dark:text-slate-400">
          You do not have permission to access this page.
        </p>
      </div>
    </div>
  );
};

const RoleProtectedRoute = ({
  children,
  allowedRoles = [],
  showAccessDenied = false,
}) => {
  const location = useLocation();

  const {
    user,
    role,
    loading,
    isAuthenticated,
  } = useSelector((state) => state.auth);

  if (loading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location,
        }}
      />
    );
  }

  const currentRole = role || user?.role;

  const isAuthorized =
    allowedRoles.length === 0 ||
    allowedRoles.includes(currentRole);

  if (!isAuthorized) {
    if (showAccessDenied) {
      return <AccessDenied />;
    }

    return (
      <Navigate
        to={getDashboardRoute(currentRole)}
        replace
      />
    );
  }

  return children;
};

RoleProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  allowedRoles: PropTypes.arrayOf(
    PropTypes.string
  ),
  showAccessDenied: PropTypes.bool,
};

export default RoleProtectedRoute;