import PropTypes from "prop-types";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { FaUsers } from "react-icons/fa";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-white/20 bg-slate-900/95 p-3 shadow-xl backdrop-blur-xl">
      <p className="mb-1 text-sm font-semibold text-white">{label}</p>
      <p className="font-medium text-violet-400">
        Users: {payload[0].value}
      </p>
    </div>
  );
};

const UserChart = ({
  title = "User Statistics",
  data = [],
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-xl dark:bg-slate-900/40">
        <div className="mb-6 h-6 w-48 animate-pulse rounded bg-slate-300 dark:bg-slate-700" />
        <div className="h-80 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="flex h-96 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/10 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/40">
        <FaUsers className="mb-3 text-5xl text-violet-500" />
        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
          No User Data Available
        </h3>
        <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
          User analytics will appear here when users register on the platform.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-xl dark:bg-slate-900/40"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            {title}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Monitor user registrations and platform growth.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-violet-500/10 px-4 py-2">
          <FaUsers className="text-violet-500" />
          <span className="font-semibold text-violet-600 dark:text-violet-400">
            Users
          </span>
        </div>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(148,163,184,0.15)"
            />

            <XAxis
              dataKey="name"
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />

            <YAxis
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />

            <Tooltip content={<CustomTooltip />} />

            <Line
              type="monotone"
              dataKey="users"
              stroke="#8b5cf6"
              strokeWidth={4}
              dot={{
                r: 5,
                strokeWidth: 2,
                fill: "#8b5cf6",
              }}
              activeDot={{
                r: 8,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

UserChart.propTypes = {
  title: PropTypes.string,
  data: PropTypes.array,
  loading: PropTypes.bool,
};

export default UserChart;