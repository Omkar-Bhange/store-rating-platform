import { ROLES } from "./roles";

/**
 * Public Routes
 */
export const PUBLIC_ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  SIGNUP: "/signup",
  
};

/**
 * Admin Routes
 */
export const ADMIN_ROUTES = {
  DASHBOARD: "/admin/dashboard",
  USERS: "/admin/users",
  STORES: "/admin/stores",
  RATINGS: "/admin/ratings",
  PROFILE: "/admin/profile",
};

/**
 * User Routes
 */
export const USER_ROUTES = {
  DASHBOARD: "/user/dashboard",
  STORES: "/user/stores",
  PROFILE: "/user/profile",
};

/**
 * Store Owner Routes
 */
export const OWNER_ROUTES = {
  DASHBOARD: "/owner/dashboard",
   
  PROFILE: "/owner/profile",
};

/**
 * Dashboard Route By Role
 */
export const DASHBOARD_ROUTES = {
  [ROLES.ADMIN]: ADMIN_ROUTES.DASHBOARD,
  [ROLES.USER]: USER_ROUTES.DASHBOARD,
  [ROLES.OWNER]: OWNER_ROUTES.DASHBOARD,
};

/**
 * Profile Route By Role
 */
export const PROFILE_ROUTES = {
  [ROLES.ADMIN]: ADMIN_ROUTES.PROFILE,
  [ROLES.USER]: USER_ROUTES.PROFILE,
  [ROLES.OWNER]: OWNER_ROUTES.PROFILE,
};

/**
 * Get Dashboard Route
 */
export const getDashboardRoute = (role) =>
  DASHBOARD_ROUTES[role] || PUBLIC_ROUTES.LOGIN;

/**
 * Get Profile Route
 */
export const getProfileRoute = (role) =>
  PROFILE_ROUTES[role] || PUBLIC_ROUTES.LOGIN;

/**
 * Check if Route is Public
 */
export const isPublicRoute = (pathname) =>
  Object.values(PUBLIC_ROUTES).includes(pathname);

/**
 * All Routes
 */
export const APP_ROUTES = {
  ...PUBLIC_ROUTES,
  ...ADMIN_ROUTES,
  ...USER_ROUTES,
  ...OWNER_ROUTES,
};

export default APP_ROUTES;