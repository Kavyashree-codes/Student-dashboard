import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const Header = ({ title = "Dashboard" }) => {
  return (
    <header className="h-20 flex items-center justify-between px-10 bg-surface/80 backdrop-blur-md sticky top-0 z-40">
      <h1 className="text-3xl font-display font-extrabold tracking-tight text-on-surface">
        {title}
      </h1>

      <div className="flex items-center gap-6">
        <div className="relative group hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search academic resources..." 
            className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 w-64 text-sm focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all"
          />
        </div>

        <button className="p-2.5 bg-surface-container-low rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container-DEFAULT transition-all relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface" />
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/20">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-on-surface leading-none">Alex Johnson</p>
            <p className="text-xs text-on-surface-variant mt-1 font-medium">B.Sc. Computer Science</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container overflow-hidden border border-primary/10">
            <User size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
