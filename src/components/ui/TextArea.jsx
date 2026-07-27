import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const TextArea = React.forwardRef(({
  label,
  error,
  success,
  helperText,
  rows = 4,
  className = '',
  id,
  showCount = false,
  maxLength,
  value,
  ...props
}, ref) => {
  const textAreaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const currentLength = typeof value === 'string' ? value.length : 0;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <div className="flex items-center justify-between">
          <label htmlFor={textAreaId} className="block text-[11px] font-semibold text-[#B5B5B5] font-sans tracking-wider uppercase">
            {label}
          </label>
          {(showCount || maxLength) && (
            <span className="text-[10px] font-mono text-[#8A8A8A]">
              {currentLength}{maxLength ? ` / ${maxLength}` : ''}
            </span>
          )}
        </div>
      )}
      <textarea
        ref={ref}
        id={textAreaId}
        rows={rows}
        value={value}
        maxLength={maxLength}
        className={twMerge(
          clsx(
            'w-full px-4 py-3.5 bg-[#181818] border border-[#2E2E2E] rounded-[12px] text-sm text-[#F5F5F5] placeholder-[#8A8A8A] font-sans transition-all duration-250 focus:outline-none focus:border-[#C8A46B] focus:ring-2 focus:ring-[#C8A46B]/30 hover:bg-[#202020] hover:border-[#3E3E3E] disabled:opacity-50 disabled:cursor-not-allowed resize-y',
            error && 'border-red-500/80 focus:border-red-500 focus:ring-red-500/20',
            success && 'border-emerald-500/80 focus:border-emerald-500 focus:ring-emerald-500/20',
            className
          )
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-400 font-sans">{error}</p>}
      {!error && helperText && <p className="text-xs text-[#8A8A8A] font-sans">{helperText}</p>}
    </div>
  );
});

TextArea.displayName = 'TextArea';
