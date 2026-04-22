import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ 
  children, 
  variant = 'primary', 
  className, 
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center px-6 py-3 rounded-md font-display font-semibold transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    primary: 'primary-gradient text-on-primary hover:brightness-110 shadow-lg shadow-primary/20',
    secondary: 'bg-surface-container-highest text-on-surface hover:bg-surface-container-high',
    tertiary: 'bg-transparent text-primary hover:bg-primary/10',
    outline: 'bg-transparent border border-outline-variant/30 text-on-surface hover:bg-surface-container-low',
    ghost: 'bg-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low',
  };

  return (
    <button 
      className={twMerge(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
