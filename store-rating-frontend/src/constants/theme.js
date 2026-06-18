/**
 * Application Theme Tokens
 */

export const THEME_MODES = {
  LIGHT: "light",
  DARK: "dark",
};

export const STATUS_COLORS = {
  SUCCESS: {
    bg: "bg-emerald-100",
    text: "text-emerald-700",
    border: "border-emerald-200",
  },

  WARNING: {
    bg: "bg-amber-100",
    text: "text-amber-700",
    border: "border-amber-200",
  },

  ERROR: {
    bg: "bg-red-100",
    text: "text-red-700",
    border: "border-red-200",
  },

  INFO: {
    bg: "bg-sky-100",
    text: "text-sky-700",
    border: "border-sky-200",
  },
};

export const RATING_COLORS = {
  EXCELLENT: "#22c55e", // 4.5 - 5
  GOOD: "#84cc16", // 3.5 - 4.4
  AVERAGE: "#facc15", // 2.5 - 3.4
  POOR: "#f97316", // 1.5 - 2.4
  BAD: "#ef4444", // 0 - 1.4
};

export const CHART_COLORS = {
  PRIMARY: "#6366f1",
  SECONDARY: "#8b5cf6",
  SUCCESS: "#10b981",
  WARNING: "#f59e0b",
  DANGER: "#ef4444",
  INFO: "#06b6d4",

  GRADIENT: [
    "#6366f1",
    "#8b5cf6",
    "#06b6d4",
    "#10b981",
    "#f59e0b",
    "#ef4444",
  ],
};

export const SIDEBAR_THEME = {
  LIGHT: {
    background: "bg-white/80",
    border: "border-slate-200",
    text: "text-slate-700",
    active: "bg-indigo-100 text-indigo-700",
    hover: "hover:bg-slate-100",
  },

  DARK: {
    background: "bg-slate-900/90",
    border: "border-slate-800",
    text: "text-slate-300",
    active: "bg-indigo-500/20 text-indigo-400",
    hover: "hover:bg-slate-800",
  },
};

export const GLASSMORPHISM = {
  CARD:
    "bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl",

  DARK_CARD:
    "bg-slate-900/40 backdrop-blur-xl border border-white/10 shadow-xl",

  NAVBAR:
    "bg-white/70 backdrop-blur-xl border-b border-white/20",

  MODAL:
    "bg-white/80 backdrop-blur-2xl border border-white/20 shadow-2xl",
};

export const DASHBOARD_COLORS = {
  USERS: "from-violet-500 to-purple-500",
  STORES: "from-cyan-500 to-blue-500",
  RATINGS: "from-yellow-400 to-orange-500",
  REVENUE: "from-emerald-500 to-green-500",
};

export const LIGHT_THEME = {
  background: "bg-slate-50",
  surface: "bg-white",
  card: "bg-white",
  textPrimary: "text-slate-900",
  textSecondary: "text-slate-500",
  border: "border-slate-200",
};

export const DARK_THEME = {
  background: "bg-slate-950",
  surface: "bg-slate-900",
  card: "bg-slate-900",
  textPrimary: "text-white",
  textSecondary: "text-slate-400",
  border: "border-slate-800",
};

export const getRatingColor = (rating = 0) => {
  if (rating >= 4.5) return RATING_COLORS.EXCELLENT;
  if (rating >= 3.5) return RATING_COLORS.GOOD;
  if (rating >= 2.5) return RATING_COLORS.AVERAGE;
  if (rating >= 1.5) return RATING_COLORS.POOR;

  return RATING_COLORS.BAD;
};

export const getThemeConfig = (mode = THEME_MODES.LIGHT) => {
  return mode === THEME_MODES.DARK
    ? DARK_THEME
    : LIGHT_THEME;
};

const themeConfig = {
  THEME_MODES,
  STATUS_COLORS,
  RATING_COLORS,
  CHART_COLORS,
  SIDEBAR_THEME,
  GLASSMORPHISM,
  DASHBOARD_COLORS,
  LIGHT_THEME,
  DARK_THEME,
};

export default themeConfig;