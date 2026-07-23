import React from 'react';
import Badge from './Badge';
import { DONATION_STATUS } from '../../utils/constants';

/**
 * @typedef {Object} StatusBadgeProps
 * @property {string|Object} status
 * @property {string} [className]
 */

const StatusBadge = ({ status, className = '' }) => {
  // Handle both string format and object format from constants
  const statusObj = typeof status === 'string' 
    ? Object.values(DONATION_STATUS).find(s => s.value === status) || { label: status, color: 'neutral' }
    : status;

  if (!statusObj) return null;

  return (
    <Badge variant={statusObj.color} className={className}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-75"></span>
      {statusObj.label}
    </Badge>
  );
};

export default StatusBadge;
