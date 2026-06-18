import PropTypes from "prop-types";

const Skeleton = ({
  variant = "card",
  rows = 5,
  className = "",
}) => {
  const baseClass =
    "animate-pulse rounded-xl bg-slate-200 dark:bg-slate-700";

  if (variant === "avatar") {
    return (
      <div
        className={`h-12 w-12 rounded-full animate-pulse bg-slate-200 dark:bg-slate-700 ${className}`}
      />
    );
  }

  if (variant === "text") {
    return (
      <div
        className={`h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-700 ${className}`}
      />
    );
  }

  if (variant === "chart") {
    return (
      <div
        className={`rounded-3xl border border-slate-200 bg-white/60 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50 ${className}`}
      >
        <div className={`${baseClass} mb-4 h-6 w-48`} />
        <div className={`${baseClass} h-80 w-full rounded-2xl`} />
      </div>
    );
  }

  if (variant === "table") {
    return (
      <div
        className={`overflow-hidden rounded-3xl border border-slate-200 bg-white/60 shadow-sm dark:border-slate-800 dark:bg-slate-900/50 ${className}`}
      >
        <div className="border-b border-slate-200 p-5 dark:border-slate-800">
          <div className={`${baseClass} h-6 w-40`} />
        </div>

        <div className="space-y-4 p-5">
          {Array.from({ length: rows }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-4 gap-4"
            >
              <div className={`${baseClass} h-5`} />
              <div className={`${baseClass} h-5`} />
              <div className={`${baseClass} h-5`} />
              <div className={`${baseClass} h-5`} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div
        className={`space-y-4 rounded-3xl border border-slate-200 bg-white/60 p-5 dark:border-slate-800 dark:bg-slate-900/50 ${className}`}
      >
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4"
          >
            <div className="h-12 w-12 animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />

            <div className="flex-1 space-y-2">
              <div className={`${baseClass} h-4 w-1/2`} />
              <div className={`${baseClass} h-3 w-1/3`} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`rounded-3xl border border-slate-200 bg-white/60 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50 ${className}`}
    >
      <div className={`${baseClass} mb-4 h-6 w-40`} />

      <div className="space-y-3">
        <div className={`${baseClass} h-4 w-full`} />
        <div className={`${baseClass} h-4 w-5/6`} />
        <div className={`${baseClass} h-4 w-4/6`} />
      </div>
    </div>
  );
};

Skeleton.propTypes = {
  variant: PropTypes.oneOf([
    "card",
    "table",
    "chart",
    "list",
    "avatar",
    "text",
  ]),
  rows: PropTypes.number,
  className: PropTypes.string,
};

export default Skeleton;