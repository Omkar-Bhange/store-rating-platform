import { useState } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const RatingStars = ({
  value = 0,
  onChange,
  size = 24,
  readOnly = false,
  showValue = true,
  className = "",
}) => {
  const [hoverValue, setHoverValue] = useState(0);

  const currentRating = hoverValue || value;

  const handleClick = (rating) => {
    if (readOnly) return;

    if (typeof onChange === "function") {
      onChange(rating);
    }
  };

  const handleKeyDown = (e, rating) => {
    if (readOnly) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick(rating);
    }
  };

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${className}`}
      role={!readOnly ? "radiogroup" : undefined}
      aria-label="Rating"
    >
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => {
          const active = star <= currentRating;

          return (
            <motion.button
              key={star}
              type="button"
              whileHover={!readOnly ? { scale: 1.15 } : {}}
              whileTap={!readOnly ? { scale: 0.9 } : {}}
              disabled={readOnly}
              role={!readOnly ? "radio" : undefined}
              aria-checked={!readOnly ? value === star : undefined}
              tabIndex={!readOnly ? 0 : -1}
              onClick={() => handleClick(star)}
              onKeyDown={(e) => handleKeyDown(e, star)}
              onMouseEnter={() => !readOnly && setHoverValue(star)}
              onMouseLeave={() => !readOnly && setHoverValue(0)}
              className={`
                transition-all
                duration-200
                focus:outline-none
                focus:ring-2
                focus:ring-yellow-400
                rounded-md
                ${readOnly ? "cursor-default" : "cursor-pointer"}
              `}
            >
              <FaStar
                size={size}
                className={`transition-all duration-200 ${
                  active
                    ? "text-yellow-400 drop-shadow-sm"
                    : "text-slate-300 dark:text-slate-600"
                }`}
              />
            </motion.button>
          );
        })}
      </div>

      {showValue && (
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          {value > 0 ? `${value}/5` : "Not Rated"}
        </span>
      )}
    </div>
  );
};

RatingStars.propTypes = {
  value: PropTypes.number,
  onChange: PropTypes.func,
  size: PropTypes.number,
  readOnly: PropTypes.bool,
  showValue: PropTypes.bool,
  className: PropTypes.string,
};

export default RatingStars;