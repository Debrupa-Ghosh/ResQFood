import React from 'react';

/**
 * @typedef {Object} BadgeProps
 * @property {React.ReactNode} children
 * @property {'success'|'warning'|'danger'|'info'|'neutral'|'delivered'} [variant='neutral']
 * @property {'sm'|'md'} [size='md']
 * @property {string} [className]
 */

const Badge = ({
  children,
  variant = 'neutral',
  size = 'md',
  className = ''
}) => {
  const variants = {
    success: 'bg-emerald-100 text-emerald-800',
    warning: 'bg-amber-100 text-amber-800',
    danger: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
    neutral: 'bg-gray-100 text-gray-800',
    delivered: 'bg-teal-100 text-teal-800'
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm'
  };

  return (
    <span className={`inline-flex items-center font-medium rounded-full ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
