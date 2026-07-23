import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';

/**
 * @typedef {Object} SearchBarProps
 * @property {string} [placeholder='Search...']
 * @property {string} value
 * @property {function} onChange
 * @property {string} [className]
 */

const SearchBar = ({
  placeholder = 'Search...',
  value,
  onChange,
  className = ''
}) => {
  const [localValue, setLocalValue] = useState(value || '');

  // Update local value if prop changes
  useEffect(() => {
    setLocalValue(value || '');
  }, [value]);

  // Debounce the actual onChange callback
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [localValue, onChange, value]);

  const handleClear = () => {
    setLocalValue('');
    onChange('');
  };

  return (
    <div className={`relative group ${className}`}>
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors">
        <Search size={18} />
      </div>
      <input
        type="text"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white border border-border rounded-xl pl-10 pr-10 py-2 text-text transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:shadow-sm"
      />
      {localValue && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text transition-colors p-0.5 rounded-full hover:bg-surface-hover"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
