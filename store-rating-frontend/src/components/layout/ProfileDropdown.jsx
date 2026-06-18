import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiUser,
  FiSettings,
  FiLogOut,
  FiChevronDown,
} from "react-icons/fi";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

// Update according to your auth slice
// import { logout } from "../redux/authSlice";

const ProfileDropdown = ({
  user = {
    name: "User",
    email: "user@example.com",
    role: "USER",
  },
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const roleRoutes = {
    ADMIN: "/admin/profile",
    USER: "/user/profile",
    OWNER: "/owner/profile",
  };

  const settingsRoutes = {
    ADMIN: "/admin/profile",
    USER: "/user/profile",
    OWNER: "/owner/profile",
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("rememberMe");

      // dispatch(logout());

      toast.success("Logged out successfully");

      navigate("/login");
    } catch (error) {
      toast.error("Failed to logout");
    }
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  const initials = user?.name
    ?.split(" ")
    ?.map((word) => word[0])
    ?.join("")
    ?.slice(0, 2)
    ?.toUpperCase();

  return (
    <div
      ref={dropdownRef}
      className="relative"
    >
      {/* Trigger */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/70 px-3 py-2 shadow-lg backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-xl dark:bg-slate-900/70"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-sm font-bold text-white">
          {initials}
        </div>

        <div className="hidden text-left md:block">
          <p className="text-sm font-semibold text-slate-800 dark:text-white">
            {user?.name}
          </p>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            {user?.role}
          </p>
        </div>

        <FiChevronDown
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          } text-slate-600 dark:text-slate-300`}
        />
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 10,
              scale: 0.95,
            }}
            transition={{
              duration: 0.2,
            }}
            className="absolute right-0 z-50 mt-3 w-72 overflow-hidden rounded-3xl border border-white/20 bg-white/80 shadow-2xl backdrop-blur-xl dark:bg-slate-900/90"
          >
            {/* Header */}
            <div className="border-b border-slate-200 p-5 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-lg font-bold text-white">
                  {initials}
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-white">
                    {user?.name}
                  </h3>

                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {user?.email}
                  </p>

                  <span className="mt-1 inline-block rounded-full bg-indigo-100 px-2 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                    {user?.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Menu */}
            <div className="p-2">
              <Link
                to={roleRoutes[user?.role] || "/profile"}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <FiUser size={18} />
                <span>My Profile</span>
              </Link>

              <Link
                to={settingsRoutes[user?.role] || "/profile"}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <FiSettings size={18} />
                <span>Settings</span>
              </Link>

              <button
                onClick={handleLogout}
                className="mt-2 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-red-600 transition hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <FiLogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileDropdown;