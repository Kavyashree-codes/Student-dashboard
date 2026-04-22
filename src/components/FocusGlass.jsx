import React from 'react';
import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

const FocusGlass = ({ children, className, title }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={twMerge(
        'glass-panel p-8 rounded-xl relative overflow-hidden',
        className
      )}
    >
      {/* Subtle decorative element for the "Focus" feel */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
      
      {title && (
        <h2 className="text-2xl font-display font-bold mb-6 text-on-surface tracking-tight">
          {title}
        </h2>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default FocusGlass;
