import PropTypes from "prop-types";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import { FaStore } from "react-icons/fa";

const COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#06b6d4",
  "#10b981",
  "#f59e0b",
  "#ef4444",
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-white/20 bg-slate-900/95 p-3 shadow-xl backdrop-blur-xl">
      <p className="mb-1 text-sm font-semibold text-white">{label}</p>
      <p className="text-cyan-400 font-medium">
        Stores: {payload[0].value}
      </p>
    </div>
  );
};

const StoreChart = ({
  title = "Store Statistics",
  data = [],
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-xl dark:bg-slate-900/40">
        <div className="mb-6 h-6 w-52 animate-pulse rounded bg-slate-300 dark:bg-slate-700" />
        <div className="h-80 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="flex h-96 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/10 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/40">
        <FaStore className="mb-3 text-5xl text-cyan-500" />
        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
          No Store Data Available
        </h3>
        <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
          Store analytics will appear once stores are added to the platform.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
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
            Visual overview of store performance and growth.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-2">
          <FaStore className="text-cyan-500" />
          <span className="font-semibold text-cyan-600 dark:text-cyan-400">
            Stores
          </span>
        </div>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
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

            <Bar
              dataKey="stores"
              radius={[12, 12, 0, 0]}
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

StoreChart.propTypes = {
  title: PropTypes.string,
  data: PropTypes.array,
  loading: PropTypes.bool,
};

export default StoreChart;