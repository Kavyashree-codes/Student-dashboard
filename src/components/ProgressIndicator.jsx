import React from 'react';

const ProgressIndicator = ({ 
  value = 0, 
  max = 100, 
  label,
  showValue = true 
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        {label && <span className="text-sm font-medium text-on-surface-variant uppercase tracking-wider">{label}</span>}
        {showValue && <span className="text-sm font-semibold text-secondary">{value}%</span>}
      </div>
      <div className="h-2 w-full bg-secondary-container/30 rounded-full overflow-hidden">
        <div 
          className="h-full bg-secondary transition-all duration-1000 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressIndicator;
