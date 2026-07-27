import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Container = ({ children, className = '', size = 'default' }) => {
  const sizes = {
    narrow: 'max-w-4xl',
    default: 'max-w-7xl',
    wide: 'max-w-8xl',
    full: 'max-w-full'
  };

  return (
    <div className={twMerge(clsx('mx-auto px-4 sm:px-6 lg:px-8 w-full', sizes[size], className))}>
      {children}
    </div>
  );
};
