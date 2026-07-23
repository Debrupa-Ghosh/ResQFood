import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, Sector } from 'recharts';

/**
 * @typedef {Object} CategoryPieChartProps
 * @property {Array<{name: string, value: number, color: string}>} data
 * @property {boolean} [showLegend=true]
 * @property {number} [innerRadius=0]
 */

const renderActiveShape = (props) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  );
};

const CategoryPieChart = ({
  data = [],
  showLegend = true,
  innerRadius = 0
}) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(null);
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-border shadow-lg rounded-xl flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: data.color }} />
          <span className="font-medium text-text">{data.name}:</span>
          <span className="font-bold text-text">{data.value}</span>
        </div>
      );
    }
    return null;
  };

  return (
    <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        innerRadius={innerRadius}
        outerRadius="80%"
        paddingAngle={2}
        dataKey="value"
        activeIndex={activeIndex}
        activeShape={renderActiveShape}
        onMouseEnter={onPieEnter}
        onMouseLeave={onPieLeave}
        animationDuration={1000}
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
        ))}
      </Pie>
      <Tooltip content={<CustomTooltip />} />
      {showLegend && (
        <Legend 
          layout="vertical" 
          verticalAlign="middle" 
          align="right"
          iconType="circle"
          wrapperStyle={{ fontSize: '12px' }}
        />
      )}
    </PieChart>
  );
};

export default CategoryPieChart;
