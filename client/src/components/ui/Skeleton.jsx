import React from 'react';

/**
 * @typedef {Object} SkeletonProps
 * @property {'text'|'card'|'circle'|'table-row'} [variant='text']
 * @property {string} [width]
 * @property {string} [height]
 * @property {number} [count=1]
 * @property {string} [className]
 */

const Skeleton = ({
  variant = 'text',
  width,
  height,
  count = 1,
  className = ''
}) => {
  const getStyles = () => {
    switch (variant) {
      case 'circle':
        return 'rounded-full';
      case 'card':
        return 'rounded-2xl';
      case 'table-row':
        return 'rounded-lg h-12 w-full';
      case 'text':
      default:
        return 'rounded-md h-4';
    }
  };

  const inlineStyles = {};
  if (width) inlineStyles.width = width;
  if (height) inlineStyles.height = height;

  const renderSkeleton = (i) => (
    <div
      key={i}
      className={`shimmer bg-surface-hover ${getStyles()} ${className}`}
      style={inlineStyles}
    />
  );

  if (count === 1) return renderSkeleton(0);

  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: count }).map((_, i) => renderSkeleton(i))}
    </div>
  );
};

export default Skeleton;
