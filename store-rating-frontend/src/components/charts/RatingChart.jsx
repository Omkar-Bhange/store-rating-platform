import PropTypes from "prop-types";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { FaStar } from "react-icons/fa";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-white/20 bg-slate-900/95 p-3 shadow-xl backdrop-blur-xl">
      <p className="mb-1 text-sm font-semibold text-white">{label}</p>
      <p className="flex items-center gap-2 text-yellow-400">
        <FaStar size={14} />
        {payload[0].value} Rating
      </p>
    </div>
  );
};

CustomTooltip.propTypes = {
  active: PropTypes.bool,
  payload: PropTypes.array,
  label: PropTypes.string,
};

const RatingChart = ({
  data = [],
  title = "Ratings Overview",
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl dark:bg-slate-900/40">
        <div className="mb-6 h-6 w-48 animate-pulse rounded bg-slate-300 dark:bg-slate-700" />
        <div className="h-80 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="flex h-96 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/10 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/40">
        <FaStar className="mb-3 text-4xl text-yellow-400" />
        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
          No Rating Data Available
        </h3>
        <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
          Ratings will appear here once users start submitting reviews.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-xl dark:bg-slate-900/40"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            {title}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Track rating trends and customer satisfaction.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-yellow-500/10 px-4 py-2">
          <FaStar className="text-yellow-500" />
          <span className="font-semibold text-yellow-600 dark:text-yellow-400">
            Ratings
          </span>
        </div>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="ratingGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#facc15" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#facc15" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(148,163,184,0.2)"
            />

            <XAxis
              dataKey="name"
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />

            <YAxis
              domain={[0, 5]}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />

            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey="rating"
              stroke="#facc15"
              strokeWidth={3}
              fill="url(#ratingGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

RatingChart.propTypes = {
  data: PropTypes.array,
  title: PropTypes.string,
  loading: PropTypes.bool,
};

export default RatingChart;