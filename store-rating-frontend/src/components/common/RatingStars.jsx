import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const RatingStars = ({
  rating = 0,
  maxStars = 5,
  size = 'md',
  readOnly = false,
  interactive = true,
  showCount = false,
  totalReviews = 0,
  onRatingChange = null,
  color = 'yellow',
  className = '',
  starClassName = '',
  label = '',
  showLabel = false,
  precision = 1, // 0.5 for half stars, 1 for whole stars
  ...props
}) => {
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(rating);
  const [isHovering, setIsHovering] = useState(false);

  // Size configurations
  const sizes = {
    sm: {
      star: 'w-4 h-4',
      text: 'text-sm',
      gap: 'gap-0.5',
    },
    md: {
      star: 'w-6 h-6',
      text: 'text-base',
      gap: 'gap-1',
    },
    lg: {
      star: 'w-8 h-8',
      text: 'text-lg',
      gap: 'gap-1.5',
    },
    xl: {
      star: 'w-10 h-10',
      text: 'text-xl',
      gap: 'gap-2',
    },
  };

  // Color configurations
  const colors = {
    yellow: {
      bg: 'text-yellow-400 dark:text-yellow-300',
      hover: 'hover:text-yellow-500 dark:hover:text-yellow-200',
      selected: 'text-yellow-500 dark:text-yellow-300',
      count: 'text-yellow-600 dark:text-yellow-400',
    },
    orange: {
      bg: 'text-orange-400 dark:text-orange-300',
      hover: 'hover:text-orange-500 dark:hover:text-orange-200',
      selected: 'text-orange-500 dark:text-orange-300',
      count: 'text-orange-600 dark:text-orange-400',
    },
    blue: {
      bg: 'text-blue-400 dark:text-blue-300',
      hover: 'hover:text-blue-500 dark:hover:text-blue-200',
      selected: 'text-blue-500 dark:text-blue-300',
      count: 'text-blue-600 dark:text-blue-400',
    },
    pink: {
      bg: 'text-pink-400 dark:text-pink-300',
      hover: 'hover:text-pink-500 dark:hover:text-pink-200',
      selected: 'text-pink-500 dark:text-pink-300',
      count: 'text-pink-600 dark:text-pink-400',
    },
    purple: {
      bg: 'text-purple-400 dark:text-purple-300',
      hover: 'hover:text-purple-500 dark:hover:text-purple-200',
      selected: 'text-purple-500 dark:text-purple-300',
      count: 'text-purple-600 dark:text-purple-400',
    },
  };

  const currentColor = colors[color] || colors.yellow;

  // Handle star click
  const handleStarClick = useCallback((value) => {
    if (readOnly || !interactive) return;
    
    const newRating = selectedRating === value ? 0 : value;
    setSelectedRating(newRating);
    
    if (onRatingChange) {
      onRatingChange(newRating);
    }
  }, [selectedRating, readOnly, interactive, onRatingChange]);

  // Handle star hover
  const handleStarHover = useCallback((value) => {
    if (readOnly || !interactive) return;
    setHoverRating(value);
    setIsHovering(true);
  }, [readOnly, interactive]);

  // Handle star leave
  const handleStarLeave = useCallback(() => {
    if (readOnly || !interactive) return;
    setHoverRating(0);
    setIsHovering(false);
  }, [readOnly, interactive]);

  // Calculate displayed rating
  const displayRating = isHovering && !readOnly ? hoverRating : selectedRating || rating;

  // Render individual star
  const renderStar = (index) => {
    const starValue = index + 1;
    const isFilled = displayRating >= starValue;
    const isHalf = displayRating > index && displayRating < starValue && precision === 0.5;
    
    // Determine star state
    let StarIcon = FaRegStar;
    let starColor = 'text-gray-300 dark:text-gray-600';
    
    if (isFilled) {
      StarIcon = FaStar;
      starColor = currentColor.selected;
    } else if (isHalf) {
      StarIcon = FaStarHalfAlt;
      starColor = currentColor.selected;
    }

    // Animation variants
    const starVariants = {
      initial: { scale: 1 },
      hover: { 
        scale: 1.2,
        rotate: [0, -10, 10, -5, 5, 0],
        transition: { duration: 0.3 },
      },
      tap: { scale: 0.8 },
    };

    // Determine if interactive
    const isInteractive = !readOnly && interactive;

    return (
      <motion.div
        key={index}
        variants={starVariants}
        initial="initial"
        whileHover={isInteractive ? 'hover' : undefined}
        whileTap={isInteractive ? 'tap' : undefined}
        className={`
          relative
          ${sizes[size].star}
          ${isInteractive ? 'cursor-pointer' : 'cursor-default'}
          ${isFilled || isHalf ? starColor : 'text-gray-300 dark:text-gray-600'}
          transition-colors duration-200
          ${starClassName}
        `}
        onClick={() => handleStarClick(starValue)}
        onMouseEnter={() => handleStarHover(starValue)}
        onMouseLeave={handleStarLeave}
        role={isInteractive ? 'button' : 'img'}
        aria-label={`${starValue} stars`}
        tabIndex={isInteractive ? 0 : undefined}
        onKeyDown={(e) => {
          if (isInteractive && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            handleStarClick(starValue);
          }
        }}
      >
        <StarIcon className="w-full h-full" />
        
        {/* Tooltip on hover for interactive */}
        {isInteractive && isHovering && hoverRating === starValue && (
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: -30 }}
            className="
              absolute left-1/2 -translate-x-1/2
              px-2 py-0.5
              text-xs font-medium
              bg-gray-900 dark:bg-gray-700
              text-white
              rounded
              pointer-events-none
              whitespace-nowrap
            "
          >
            {starValue} star{starValue > 1 ? 's' : ''}
          </motion.span>
        )}
      </motion.div>
    );
  };

  // Render stars
  const renderStars = () => {
    return Array.from({ length: maxStars }, (_, index) => renderStar(index));
  };

  // Rating display value
  const displayRatingValue = Number(displayRating).toFixed(1);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Label */}
      {showLabel && label && (
        <span className={`font-medium text-gray-700 dark:text-gray-300 ${sizes[size].text}`}>
          {label}
        </span>
      )}

      {/* Stars container */}
      <div 
        className={`flex items-center ${sizes[size].gap}`}
        onMouseLeave={handleStarLeave}
        role={!readOnly ? 'radiogroup' : 'img'}
        aria-label={`Rating: ${displayRatingValue} out of ${maxStars} stars`}
      >
        {renderStars()}
      </div>

      {/* Rating value and count */}
      <div className="flex items-center gap-2">
        {!readOnly && displayRating > 0 && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`font-semibold ${currentColor.selected} ${sizes[size].text}`}
          >
            {displayRatingValue}
          </motion.span>
        )}
        
        {showCount && totalReviews > 0 && (
          <span className={`text-gray-500 dark:text-gray-400 ${sizes[size].text}`}>
            ({totalReviews} {totalReviews === 1 ? 'review' : 'reviews'})
          </span>
        )}
      </div>
    </div>
  );
};

RatingStars.displayName = 'RatingStars';

export default RatingStars;