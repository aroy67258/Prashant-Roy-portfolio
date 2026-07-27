import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Input = React.forwardRef(({
  label,
  error,
  success,
  helperText,
  className = '',
  id,
  type = 'text',
  showCount = false,
  maxLength,
  value,
  rightIcon,
  ...props
}, ref) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const currentLength = typeof value === 'string' ? value.length : 0;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <div className="flex items-center justify-between">
          <label htmlFor={inputId} className="block text-[11px] font-semibold text-[#B5B5B5] font-sans tracking-wider uppercase">
            {label}
          </label>
          {(showCount || maxLength) && (
            <span className="text-[10px] font-mono text-[#8A8A8A]">
              {currentLength}{maxLength ? ` / ${maxLength}` : ''}
            </span>
          )}
        </div>
      )}
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          type={type}
          value={value}
          maxLength={maxLength}
          className={twMerge(
            clsx(
              'w-full px-4 py-3.5 bg-[#181818] border border-[#2E2E2E] rounded-[12px] text-sm text-[#F5F5F5] placeholder-[#8A8A8A] font-sans transition-all duration-250 focus:outline-none focus:border-[#C8A46B] focus:ring-2 focus:ring-[#C8A46B]/30 hover:bg-[#202020] hover:border-[#3E3E3E] disabled:opacity-50 disabled:cursor-not-allowed',
              rightIcon && 'pr-11',
              error && 'border-red-500/80 focus:border-red-500 focus:ring-red-500/20',
              success && 'border-emerald-500/80 focus:border-emerald-500 focus:ring-emerald-500/20',
              className
            )
          )}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center justify-center">
            {rightIcon}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-400 font-sans">{error}</p>}
      {!error && helperText && <p className="text-xs text-[#8A8A8A] font-sans">{helperText}</p>}
    </div>
  );
});

Input.displayName = 'Input';
