import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

/**
 * @typedef {Object} TrendLineChartProps
 * @property {Array} data
 * @property {string} dataKey
 * @property {string} [dataKey2]
 * @property {string} [color='#16A34A']
 * @property {string} [color2='#0F766E']
 */

const TrendLineChart = ({
  data = [],
  dataKey = 'value',
  dataKey2,
  color = '#16A34A', // emerald-600
  color2 = '#0F766E'  // teal-700
}) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-border shadow-lg rounded-xl">
          <p className="font-medium text-text mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-text-secondary capitalize">{entry.name}:</span>
              <span className="font-semibold text-text">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
      <XAxis 
        dataKey="name" 
        axisLine={false} 
        tickLine={false} 
        tick={{ fill: '#64748B', fontSize: 12 }} 
        dy={10}
      />
      <YAxis 
        axisLine={false} 
        tickLine={false} 
        tick={{ fill: '#64748B', fontSize: 12 }}
      />
      <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#E2E8F0', strokeWidth: 2, strokeDasharray: '4 4' }} />
      {dataKey2 && <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />}
      
      <Line
        type="monotone"
        dataKey={dataKey}
        stroke={color}
        strokeWidth={3}
        dot={false}
        activeDot={{ r: 6, fill: color, stroke: '#fff', strokeWidth: 2 }}
        animationDuration={1500}
      />
      
      {dataKey2 && (
        <Line
          type="monotone"
          dataKey={dataKey2}
          stroke={color2}
          strokeWidth={3}
          dot={false}
          activeDot={{ r: 6, fill: color2, stroke: '#fff', strokeWidth: 2 }}
          animationDuration={1500}
        />
      )}
    </LineChart>
  );
};

export default TrendLineChart;
