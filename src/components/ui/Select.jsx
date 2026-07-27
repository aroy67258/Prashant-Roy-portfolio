import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Select = React.forwardRef(({
  label,
  options = [],
  error,
  success,
  helperText,
  className = '',
  id,
  ...props
}, ref) => {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={selectId} className="block text-[11px] font-semibold text-[#B5B5B5] font-sans tracking-wider uppercase">
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        className={twMerge(
          clsx(
            'w-full px-4 py-3.5 bg-[#181818] border border-[#2E2E2E] rounded-[12px] text-sm text-[#F5F5F5] font-sans transition-all duration-250 focus:outline-none focus:border-[#C8A46B] focus:ring-2 focus:ring-[#C8A46B]/30 hover:bg-[#202020] hover:border-[#3E3E3E] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
            error && 'border-red-500/80 focus:border-red-500 focus:ring-red-500/20',
            success && 'border-emerald-500/80 focus:border-emerald-500 focus:ring-emerald-500/20',
            className
          )
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-[#181818] text-[#F5F5F5] py-2">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-400 font-sans">{error}</p>}
      {!error && helperText && <p className="text-xs text-[#8A8A8A] font-sans">{helperText}</p>}
    </div>
  );
});

Select.displayName = 'Select';
