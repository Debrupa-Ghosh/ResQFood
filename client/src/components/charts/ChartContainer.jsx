import React from 'react';
import Card from '../ui/Card';
import Skeleton from '../ui/Skeleton';
import { ResponsiveContainer } from 'recharts';

/**
 * @typedef {Object} ChartContainerProps
 * @property {string} title
 * @property {string} [subtitle]
 * @property {React.ReactNode} children
 * @property {boolean} [loading=false]
 * @property {boolean} [empty=false]
 * @property {string} [className]
 * @property {React.ReactNode} [action]
 * @property {number|string} [height=300]
 */

const ChartContainer = ({
  title,
  subtitle,
  children,
  loading = false,
  empty = false,
  className = '',
  action,
  height = 300
}) => {
  return (
    <Card className={`flex flex-col ${className}`}>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text">{title}</h3>
          {subtitle && <p className="text-sm text-text-secondary mt-1">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>

      <div style={{ height }} className="w-full relative">
        {loading ? (
          <div className="w-full h-full flex flex-col justify-end gap-4 pb-8">
            <Skeleton variant="text" height="100%" />
          </div>
        ) : empty ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-text-secondary">
            <svg className="w-16 h-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p>No data available for this period</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            {children}
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
};

export default ChartContainer;
