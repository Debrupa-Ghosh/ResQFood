import React, { useState, useRef, useEffect } from 'react';
import { Filter, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * @typedef {Object} FilterDropdownProps
 * @property {string} label
 * @property {Array<{value: string, label: string}>} options
 * @property {string|Array<string>} selected
 * @property {function} onChange
 * @property {boolean} [multiple=false]
 * @property {string} [className]
 */

const FilterDropdown = ({
  label,
  options = [],
  selected,
  onChange,
  multiple = false,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (value) => {
    if (multiple) {
      const currentSelected = Array.isArray(selected) ? selected : [];
      if (currentSelected.includes(value)) {
        onChange(currentSelected.filter(v => v !== value));
      } else {
        onChange([...currentSelected, value]);
      }
    } else {
      onChange(value);
      setIsOpen(false);
    }
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onChange(multiple ? [] : '');
    setIsOpen(false);
  };

  const isSelected = (value) => {
    if (multiple) {
      return Array.isArray(selected) && selected.includes(value);
    }
    return selected === value;
  };

  const hasSelection = multiple ? (Array.isArray(selected) && selected.length > 0) : !!selected;

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-colors ${
          hasSelection 
            ? 'border-primary bg-emerald-50 text-emerald-800' 
            : 'border-border bg-white text-text hover:bg-surface-hover'
        }`}
      >
        <Filter size={16} />
        <span className="text-sm font-medium">{label}</span>
        {hasSelection && multiple && (
          <span className="flex items-center justify-center w-5 h-5 text-xs bg-primary text-white rounded-full">
            {selected.length}
          </span>
        )}
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-20 top-full mt-2 left-0 min-w-[200px] bg-white rounded-xl shadow-lg border border-border py-2 overflow-hidden"
          >
            {hasSelection && (
              <div className="px-3 pb-2 border-b border-border-light mb-2">
                <button
                  onClick={handleClear}
                  className="text-xs font-medium text-text-secondary hover:text-text transition-colors"
                >
                  Clear Selection
                </button>
              </div>
            )}
            
            <div className="max-h-60 overflow-y-auto">
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSelect(option.value)}
                  className="w-full text-left px-4 py-2 text-sm flex items-center justify-between hover:bg-surface-hover transition-colors"
                >
                  <span className={isSelected(option.value) ? 'font-medium text-text' : 'text-text'}>
                    {option.label}
                  </span>
                  {isSelected(option.value) && (
                    <Check size={16} className="text-primary" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FilterDropdown;
