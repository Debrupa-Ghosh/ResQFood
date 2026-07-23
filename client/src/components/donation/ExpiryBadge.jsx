import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

/**
 * @typedef {Object} ExpiryBadgeProps
 * @property {string} expiryTime
 * @property {'HIGH'|'MEDIUM'|'LOW'} [priority]
 * @property {string} [className]
 */

const ExpiryBadge = ({
  expiryTime,
  priority = 'MEDIUM',
  className = ''
}) => {
  const [timeLeft, setTimeLeft] = useState('');
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      if (!expiryTime) return;
      
      const now = new Date();
      const expiry = new Date(expiryTime);
      const diffInMs = expiry - now;
      
      if (diffInMs <= 0) {
        setIsExpired(true);
        setTimeLeft('Expired');
        return;
      }
      
      const hours = Math.floor(diffInMs / (1000 * 60 * 60));
      const mins = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
      
      if (hours > 0) {
        setTimeLeft(`${hours}h ${mins}m left`);
      } else {
        setTimeLeft(`${mins}m left`);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 60000); // update every minute
    
    return () => clearInterval(timer);
  }, [expiryTime]);

  if (!expiryTime) return null;

  const priorityStyles = {
    HIGH: 'bg-danger text-white animate-pulse',
    MEDIUM: 'bg-amber-100 text-amber-800',
    LOW: 'bg-emerald-100 text-emerald-800'
  };

  const finalStyle = isExpired ? 'bg-gray-100 text-gray-500 line-through' : priorityStyles[priority];

  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${finalStyle} ${className}`}>
      <Clock size={14} />
      <span>{timeLeft}</span>
    </div>
  );
};

export default ExpiryBadge;
