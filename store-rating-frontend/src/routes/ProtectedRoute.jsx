import PropTypes from "prop-types";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

const FullPageLoader = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 1,
          ease: "linear",
        }}
        className="h-14 w-14 rounded-full border-4 border-indigo-500 border-t-transparent"
      />
    </div>
  );
};

const ProtectedRoute = ({
  allowedRoles = [],
  redirectTo = "/login",
  children,
}) => {
  const location = useLocation();

  const {
    isAuthenticated,
    role,
    loading,
  } = useSelector((state) => state.auth);

  if (loading) {
    return <FullPageLoader />;
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to={redirectTo}
        replace
        state={{
          from: location.pathname,
        }}
      />
    );
  }

  if (
  allowedRoles.length > 0 &&
  !allowedRoles.includes(role)
) {
  return (
    <Navigate
      to="/unauthorized"
      replace
    />
  );
}

  if (children) {
    return children;
  }

  return <Outlet />;
};

ProtectedRoute.propTypes = {
  allowedRoles: PropTypes.arrayOf(
    PropTypes.string
  ),
  redirectTo: PropTypes.string,
  children: PropTypes.node,
};

export default ProtectedRoute;