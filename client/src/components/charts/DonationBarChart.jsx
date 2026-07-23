import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell
} from 'recharts';

/**
 * @typedef {Object} DonationBarChartProps
 * @property {Array} data
 * @property {string} [color='#16A34A']
 * @property {boolean} [horizontal=false]
 * @property {number} [barSize=32]
 */

const DonationBarChart = ({
  data = [],
  color = '#16A34A',
  horizontal = false,
  barSize = 32
}) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-border shadow-lg rounded-xl">
          <p className="font-medium text-text mb-1">{label}</p>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
            <span className="font-semibold text-text">{payload[0].value}</span>
            <span className="text-text-secondary">donations</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <BarChart 
      data={data} 
      layout={horizontal ? "vertical" : "horizontal"}
      margin={horizontal ? { top: 5, right: 30, left: 20, bottom: 5 } : { top: 5, right: 5, left: -20, bottom: 0 }}
    >
      <CartesianGrid 
        strokeDasharray="3 3" 
        vertical={!horizontal} 
        horizontal={horizontal} 
        stroke="#E2E8F0" 
      />
      
      {horizontal ? (
        <>
          <XAxis type="number" hide />
          <YAxis 
            type="category" 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748B', fontSize: 12 }} 
          />
        </>
      ) : (
        <>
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
        </>
      )}
      
      <Tooltip cursor={{ fill: '#F8FAFC' }} content={<CustomTooltip />} />
      
      <Bar 
        dataKey="value" 
        fill={color} 
        radius={horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]} 
        barSize={barSize}
        animationDuration={1500}
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={entry.color || color} />
        ))}
      </Bar>
    </BarChart>
  );
};

export default DonationBarChart;
