import React from 'react';
import { motion } from 'framer-motion';
import StatusBadge from '../ui/StatusBadge';
import { formatDateTime } from '../../utils/formatters';

/**
 * @typedef {Object} DonationTimelineProps
 * @property {Array<{status: string, date: string, changedBy: string, note?: string}>} history
 */

const DonationTimeline = ({ history = [] }) => {
  if (!history.length) return null;

  // Sort history newest first if not already
  const sortedHistory = [...history].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="relative pl-6 space-y-8 before:absolute before:inset-0 before:ml-8 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
      {sortedHistory.map((item, index) => (
        <motion.div 
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
        >
          {/* Timeline dot */}
          <div className="flex items-center justify-center w-5 h-5 rounded-full border-4 border-white bg-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-[-28px] md:static" />
          
          {/* Content */}
          <div className="w-[calc(100%-2rem)] md:w-[calc(50%-2rem)] bg-white p-4 rounded-xl border border-border shadow-sm">
            <div className="flex flex-col gap-1 mb-2">
              <StatusBadge status={item.status} />
              <time className="text-xs font-medium text-text-secondary">
                {formatDateTime(item.date)}
              </time>
            </div>
            
            <p className="text-sm text-text font-medium">
              Updated by {item.changedBy || 'System'}
            </p>
            
            {item.note && (
              <p className="mt-2 text-sm text-text-secondary bg-surface p-2 rounded-lg italic">
                "{item.note}"
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default DonationTimeline;
