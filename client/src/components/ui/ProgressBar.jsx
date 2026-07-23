import React from 'react';
import { motion } from 'framer-motion';

/**
 * @typedef {Object} ProgressBarProps
 * @property {number} value
 * @property {string} color
 * @property {string} [label]
 * @property {boolean} [showPercentage=false]
 * @property {'sm'|'md'} [size='md']
 */

const ProgressBar = ({
  value = 0,
  color = 'bg-primary',
  label,
  showPercentage = false,
  size = 'md'
}) => {
  const safeValue = Math.min(Math.max(Number(value) || 0, 0), 100);
  
  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5'
  };

  return (
    <div className="w-full flex flex-col gap-1.5">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center text-sm font-medium">
          {label && <span className="text-text">{label}</span>}
          {showPercentage && <span className="text-text-secondary">{safeValue.toFixed(0)}%</span>}
        </div>
      )}
      <div className={`w-full bg-surface-hover rounded-full overflow-hidden ${sizes[size]}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${safeValue}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
