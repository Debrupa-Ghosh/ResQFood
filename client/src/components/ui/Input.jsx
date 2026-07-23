import React from 'react';
import { Search, X } from 'lucide-react';

/**
 * @typedef {Object} InputProps
 * @property {string} [label]
 * @property {string} name
 * @property {string} [type='text']
 * @property {string} [placeholder]
 * @property {string} [error]
 * @property {React.ElementType} [icon]
 * @property {Object} [register]
 * @property {boolean} [required]
 * @property {string} [className]
 * @property {string} [id]
 */

const Input = React.forwardRef(({
  label,
  name,
  type = 'text',
  placeholder,
  error,
  icon: Icon,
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
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none">
            <Icon size={18} />
          </div>
        )}
        <input
          id={id || name}
          type={type}
          placeholder={placeholder}
          className={`w-full rounded-xl border bg-white px-4 py-2.5 text-text transition-colors
            focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
            disabled:bg-surface-hover disabled:cursor-not-allowed
            ${Icon ? 'pl-10' : ''}
            ${error ? 'border-danger focus:ring-danger/20 focus:border-danger' : 'border-border'}
          `}
          {...(register ? register(name) : { name })}
          ref={ref}
          {...rest}
        />
      </div>
      {error && <span className="text-sm text-danger mt-1">{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
