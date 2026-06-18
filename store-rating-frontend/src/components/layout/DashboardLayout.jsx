import { useState } from "react";
import { Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";

import Sidebar from "../components/common/Sidebar";
import Navbar from "../components/common/Navbar";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSidebarOpen(false)}
                className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              />

              {/* Drawer */}
              <motion.div
                initial={{ x: -320 }}
                animate={{ x: 0 }}
                exit={{ x: -320 }}
                transition={{ duration: 0.25 }}
                className="fixed left-0 top-0 z-50 h-full w-72 border-r border-white/10 bg-white/80 shadow-2xl backdrop-blur-xl dark:bg-slate-900/95 lg:hidden"
              >
                <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-800">
                  <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                    Dashboard
                  </h2>

                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="rounded-lg p-2 transition hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <HiX className="text-xl text-slate-700 dark:text-white" />
                  </button>
                </div>

                <Sidebar mobile />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="flex min-h-screen flex-1 flex-col">
          {/* Top Navbar */}
          <div className="sticky top-0 z-30">
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setSidebarOpen(true)}
                className="fixed left-4 top-4 z-40 rounded-xl border border-white/20 bg-white/80 p-2 shadow-lg backdrop-blur-xl dark:bg-slate-900/80"
              >
                <HiMenuAlt3 className="text-2xl text-slate-800 dark:text-white" />
              </button>
            </div>

            <Navbar />
          </div>

          {/* Page Content */}
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex-1 p-4 sm:p-6 lg:p-8"
          >
            <div className="mx-auto w-full max-w-[1600px]">
              <Outlet />
            </div>
          </motion.main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;