import React, { useState } from 'react';

/**
 * @typedef {Object} DateRangePickerProps
 * @property {string} startDate
 * @property {string} endDate
 * @property {function} onChange
 * @property {string} [className]
 */

const DateRangePicker = ({
  startDate,
  endDate,
  onChange,
  className = ''
}) => {
  const [activePreset, setActivePreset] = useState(null);

  const presets = [
    { label: 'Last 7 days', days: 7 },
    { label: 'Last 30 days', days: 30 },
    { label: 'Last 90 days', days: 90 },
    { label: 'This Year', days: 365 }
  ];

  const handlePresetClick = (preset) => {
    setActivePreset(preset.label);
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - preset.days);
    
    onChange({
      startDate: start.toISOString().split('T')[0],
      endDate: end.toISOString().split('T')[0]
    });
  };

  const handleDateChange = (type, value) => {
    setActivePreset(null);
    onChange({
      startDate: type === 'start' ? value : startDate,
      endDate: type === 'end' ? value : endDate
    });
  };

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <button
            key={preset.label}
            onClick={() => handlePresetClick(preset)}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
              activePreset === preset.label
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-surface-hover text-text-secondary hover:bg-gray-200'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>
      
      <div className="flex items-center gap-2">
        <input
          type="date"
          value={startDate || ''}
          onChange={(e) => handleDateChange('start', e.target.value)}
          className="border border-border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        />
        <span className="text-text-secondary text-sm">to</span>
        <input
          type="date"
          value={endDate || ''}
          onChange={(e) => handleDateChange('end', e.target.value)}
          className="border border-border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        />
      </div>
    </div>
  );
};

export default DateRangePicker;
