import React from 'react';
import { PieChart, Pie, Cell, Tooltip } from 'recharts';

/**
 * @typedef {Object} StatusDonutChartProps
 * @property {Array<{name: string, value: number, color: string}>} data
 * @property {string} [centerText]
 * @property {string} [centerSubText]
 */

const StatusDonutChart = ({
  data = [],
  centerText,
  centerSubText
}) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const percent = total > 0 ? ((data.value / total) * 100).toFixed(1) : 0;
      
      return (
        <div className="bg-white px-3 py-2 border border-border shadow-lg rounded-xl flex items-center gap-2 text-sm">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: data.color }} />
          <span className="font-medium text-text">{data.name}:</span>
          <span className="font-bold text-text">{data.value}</span>
          <span className="text-text-secondary ml-1">({percent}%)</span>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <PieChart width={300} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius="70%"
          outerRadius="90%"
          paddingAngle={3}
          dataKey="value"
          animationDuration={1500}
          stroke="none"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
      
      {(centerText || centerSubText) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          {centerText && (
            <span className="text-3xl font-bold text-text">{centerText}</span>
          )}
          {centerSubText && (
            <span className="text-sm font-medium text-text-secondary mt-1">{centerSubText}</span>
          )}
        </div>
      )}
    </div>
  );
};

export default StatusDonutChart;
