/**
 * System Roles
 */
export const ROLES = {
  ADMIN: "ADMIN",
  USER: "USER",
  OWNER: "OWNER",
};

/**
 * Human Readable Labels
 */
export const ROLE_LABELS = {
  [ROLES.ADMIN]: "System Administrator",
  [ROLES.USER]: "Normal User",
  [ROLES.OWNER]: "Store Owner",
};

/**
 * Dashboard Landing Routes
 */
export const ROLE_DASHBOARD_ROUTES = {
  [ROLES.ADMIN]: "/admin/dashboard",
  [ROLES.USER]: "/user/dashboard",
  [ROLES.OWNER]: "/owner/dashboard",
};

/**
 * Profile Routes
 */
export const ROLE_PROFILE_ROUTES = {
  [ROLES.ADMIN]: "/admin/profile",
  [ROLES.USER]: "/user/profile",
  [ROLES.OWNER]: "/owner/profile",
};

/**
 * Sidebar Access
 */
export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: [
    "dashboard",
    "users",
    "stores",
    "ratings",
    "profile",
  ],

  [ROLES.USER]: [
    "dashboard",
    "stores",
    "ratings",
    "profile",
  ],

  [ROLES.OWNER]: [
    "dashboard",
     
    "profile",
  ],
};

/**
 * Check Role
 */
export const isAdmin = (role) =>
  role === ROLES.ADMIN;

export const isUser = (role) =>
  role === ROLES.USER;

export const isOwner = (role) =>
  role === ROLES.OWNER;

/**
 * Validate Role
 */
export const isValidRole = (role) =>
  Object.values(ROLES).includes(role);

/**
 * Check Permission
 */
export const hasPermission = (
  role,
  permission
) => {
  if (!role || !permission) return false;

  return (
    ROLE_PERMISSIONS[role]?.includes(permission) ||
    false
  );
};

/**
 * Get Dashboard Route
 */
export const getDashboardRoute = (role) =>
  ROLE_DASHBOARD_ROUTES[role] || "/login";

/**
 * Get Profile Route
 */
export const getProfileRoute = (role) =>
  ROLE_PROFILE_ROUTES[role] || "/login";

/**
 * Default Export
 */
const rolesConfig = {
  ROLES,
  ROLE_LABELS,
  ROLE_DASHBOARD_ROUTES,
  ROLE_PROFILE_ROUTES,
  ROLE_PERMISSIONS,
};

export default rolesConfig;