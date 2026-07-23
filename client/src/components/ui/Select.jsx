import React from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * @typedef {Object} SelectProps
 * @property {string} [label]
 * @property {string} name
 * @property {Array<{value: string|number, label: string}>} options
 * @property {string} [error]
 * @property {Object} [register]
 * @property {boolean} [required]
 * @property {string} [className]
 * @property {string} [id]
 */

const Select = React.forwardRef(({
  label,
  name,
  options = [],
  error,
  register,
  required,
  className = '',
  id,
  ...rest
}, ref) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id || name} className="text-sm font-medium text-text">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          id={id || name}
          className={`w-full rounded-xl border bg-white px-4 py-2.5 text-text transition-colors appearance-none
            focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
            disabled:bg-surface-hover disabled:cursor-not-allowed
            ${error ? 'border-danger focus:ring-danger/20 focus:border-danger' : 'border-border'}
          `}
          {...(register ? register(name) : { name })}
          ref={ref}
          {...rest}
        >
          <option value="" disabled>Select an option</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none">
          <ChevronDown size={18} />
        </div>
      </div>
      {error && <span className="text-sm text-danger mt-1">{error}</span>}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;
