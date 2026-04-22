import React from 'react';
import { twMerge } from 'tailwind-merge';

const AcademicCard = ({ 
  children, 
  className, 
  title,
  subtitle,
  icon: Icon,
  ...props 
}) => {
  return (
    <div 
      className={twMerge(
        'bg-surface-container-lowest rounded-xl p-6 ambient-shadow border border-outline-variant/10 transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {(title || Icon) && (
        <div className="flex items-center justify-between mb-4">
          <div>
            {title && <h3 className="text-xl text-on-surface leading-tight">{title}</h3>}
            {subtitle && <p className="text-sm text-on-surface-variant mt-1">{subtitle}</p>}
          </div>
          {Icon && (
            <div className="p-3 bg-surface-container-low rounded-lg text-primary">
              <Icon size={24} />
            </div>
          )}
        </div>
      )}
      {children}
    </div>
  );
};

export default AcademicCard;
