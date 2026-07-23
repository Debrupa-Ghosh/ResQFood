import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Skeleton from './Skeleton';
import Card from './Card';

/**
 * @typedef {Object} MetricCardProps
 * @property {string} title
 * @property {number|string} value
 * @property {React.ElementType} icon
 * @property {{value: number, isUp: boolean}} [trend]
 * @property {'emerald'|'orange'|'blue'|'teal'|'red'|'purple'} color
 * @property {boolean} [loading=false]
 * @property {string} [id]
 */

const MetricCard = ({
  title,
  value,
  icon: Icon,
  trend,
  color,
  loading = false,
  id
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  const colors = {
    emerald: 'bg-emerald-100 text-emerald-600',
    orange: 'bg-orange-100 text-orange-600',
    blue: 'bg-blue-100 text-blue-600',
    teal: 'bg-teal-100 text-teal-600',
    red: 'bg-red-100 text-red-600',
    purple: 'bg-purple-100 text-purple-600'
  };

  useEffect(() => {
    if (loading) return;
    
    // Simple count up animation if value is a number
    if (typeof value === 'number') {
      let start = 0;
      const end = value;
      if (start === end) {
        setDisplayValue(end);
        return;
      }
      
      const duration = 1000;
      const startTime = performance.now();
      
      const updateNumber = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (easeOutExpo)
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        
        setDisplayValue(Math.floor(start + (end - start) * easeOut));
        
        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        }
      };
      
      requestAnimationFrame(updateNumber);
    } else {
      setDisplayValue(value);
    }
  }, [value, loading]);

  if (loading) {
    return (
      <Card id={id} padding="md">
        <div className="flex items-start justify-between">
          <div className="space-y-4 w-full">
            <Skeleton variant="circle" width="48px" height="48px" />
            <Skeleton variant="text" width="50%" height="28px" />
            <Skeleton variant="text" width="40%" />
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card id={id} hover padding="md">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className={`p-3 rounded-2xl ${colors[color] || colors.emerald}`}>
            <Icon size={24} strokeWidth={2} />
          </div>
          {trend && (
            <div className={`flex items-center gap-1 text-sm font-medium ${trend.isUp ? 'text-emerald-600' : 'text-red-600'}`}>
              {trend.isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
              <span>{trend.value}%</span>
            </div>
          )}
        </div>
        
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-text tabular-nums tracking-tight"
          >
            {typeof value === 'number' ? displayValue.toLocaleString() : value}
          </motion.div>
          <div className="text-sm text-text-secondary mt-1 font-medium">{title}</div>
        </div>
      </div>
    </Card>
  );
};

export default MetricCard;
