import React from 'react';

/**
 * @typedef {Object} CardProps
 * @property {React.ReactNode} children
 * @property {string} [className]
 * @property {boolean} [hover=false]
 * @property {'none'|'sm'|'md'|'lg'} [padding='md']
 * @property {function} [onClick]
 * @property {string} [id]
 */

const Card = ({
  children,
  className = '',
  hover = false,
  padding = 'md',
  onClick,
  id
}) => {
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  return (
    <div
      id={id}
      onClick={onClick}
      className={`bg-surface rounded-2xl shadow-card border border-border-light overflow-hidden
        ${hover ? 'card-hover cursor-pointer' : ''}
        ${paddingStyles[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;
