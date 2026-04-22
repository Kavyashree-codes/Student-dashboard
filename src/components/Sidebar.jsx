import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Calendar, 
  Settings, 
  GraduationCap,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'My Courses', icon: BookOpen, path: '/courses' },
    { name: 'Schedule', icon: Calendar, path: '/schedule' },
    { name: 'Academics', icon: GraduationCap, path: '/academics' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-surface-container-low border-r border-outline-variant/10 flex flex-col z-50">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 primary-gradient rounded-lg flex items-center justify-center text-on-primary">
            <GraduationCap size={24} />
          </div>
          <span className="font-display font-extrabold text-xl tracking-tight">Scholarly</span>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => twMerge(
                'flex items-center justify-between p-3 rounded-lg transition-all duration-300 group',
                isActive 
                  ? 'bg-surface-container-lowest text-primary shadow-sm' 
                  : 'text-on-surface-variant hover:bg-surface-container-DEFAULT hover:text-on-surface'
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className={twMerge(
                  "transition-colors",
                  "group-hover:text-primary"
                )} />
                <span className="font-medium">{item.name}</span>
              </div>
              <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-8 border-t border-outline-variant/10">
        <button className="flex items-center gap-3 text-on-surface-variant hover:text-error transition-colors w-full p-3 rounded-lg hover:bg-error/5">
          <LogOut size={20} />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
