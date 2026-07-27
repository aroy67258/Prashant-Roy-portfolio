import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  isLoading = false,
  type = 'button',
  onClick,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-sans font-semibold tracking-wider uppercase transition-all duration-300 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-studio-accent/40 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary: 'bg-studio-text text-studio-bg border border-studio-text hover:bg-studio-accent hover:border-studio-accent hover:text-[#FFFFFF]',
    secondary: 'bg-studio-card text-studio-text border border-studio-border hover:border-studio-text',
    accent: 'bg-studio-accent text-[#FFFFFF] border border-studio-accent hover:opacity-90',
    outline: 'bg-transparent text-studio-text border border-studio-border hover:border-studio-text',
    outlineDark: 'bg-transparent text-studio-text border border-studio-border hover:border-studio-text'
  };

  const sizes = {
    sm: 'text-[11px] px-4 py-2 gap-2',
    md: 'text-xs px-6 py-3 gap-2.5',
    lg: 'text-xs px-8 py-4 gap-3'
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
      {...props}
    >
      {isLoading ? (
        <span className="inline-block animate-spin border-2 border-current border-t-transparent rounded-full w-3.5 h-3.5 mr-2" />
      ) : null}
      {children}
    </button>
  );
};
