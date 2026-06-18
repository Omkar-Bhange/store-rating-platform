import PropTypes from "prop-types";
import { motion } from "framer-motion";

const Card = ({
  title,
  subtitle,
  children,
  footer,
  action,
  loading = false,
  className = "",
  hover = true,
}) => {
  if (loading) {
    return (
      <div
        className={`
          rounded-3xl
          border border-white/20
          bg-white/10
          p-6
          shadow-xl
          backdrop-blur-xl
          dark:bg-slate-900/40
          ${className}
        `}
      >
        <div className="mb-4 h-6 w-40 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />

        <div className="mb-2 h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-700" />

        <div className="mb-2 h-4 w-5/6 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />

        <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={
        hover
          ? {
              y: -4,
              transition: { duration: 0.2 },
            }
          : {}
      }
      className={`
        overflow-hidden
        rounded-3xl
        border border-white/20
        bg-white/10
        shadow-xl
        backdrop-blur-xl
        dark:bg-slate-900/40
        ${className}
      `}
    >
      {(title || subtitle || action) && (
        <div className="flex flex-col gap-4 border-b border-slate-200/50 p-6 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
          <div>
            {title && (
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                {title}
              </h3>
            )}

            {subtitle && (
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {subtitle}
              </p>
            )}
          </div>

          {action && <div>{action}</div>}
        </div>
      )}

      <div className="p-6">{children}</div>

      {footer && (
        <div className="border-t border-slate-200/50 bg-slate-50/40 p-4 dark:border-slate-800 dark:bg-slate-900/20">
          {footer}
        </div>
      )}
    </motion.div>
  );
};

Card.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  children: PropTypes.node.isRequired,
  footer: PropTypes.node,
  action: PropTypes.node,
  loading: PropTypes.bool,
  className: PropTypes.string,
  hover: PropTypes.bool,
};

export default Card;