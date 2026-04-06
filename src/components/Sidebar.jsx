import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Users, label: 'Students', path: '/students' },
    { icon: GraduationCap, label: 'Teachers', path: '/teachers' },
    { icon: BookOpen, label: 'Classes', path: '/classes' },
    { icon: Calendar, label: 'Schedule', path: '/schedule' },
  ];

  return (
    <aside 
      className={`glass-panel fixed lg:sticky top-0 left-0 h-screen z-40 transition-all duration-300 ease-in-out flex flex-col ${
        isOpen ? 'w-64' : 'w-20'
      } ${!isOpen ? '-translate-x-full lg:translate-x-0' : 'translate-x-0'}`}
    >
      <div className="flex items-center justify-between h-20 px-4 border-b border-slate-700/50">
        <div className={`flex items-center gap-3 overflow-hidden ${!isOpen && 'lg:hidden'}`}>
          <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shrink-0">
            <GraduationCap className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-indigo-400 to-purple-400 whitespace-nowrap">
            EduManage
          </span>
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="hidden lg:flex p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative ${
                  isActive 
                    ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={22} className={`shrink-0 ${isActive ? 'text-indigo-400' : 'group-hover:text-slate-200'}`} />
                  <span className={`font-medium whitespace-nowrap transition-opacity duration-200 ${
                    !isOpen ? 'lg:opacity-0 lg:w-0' : 'opacity-100 w-auto'
                  }`}>
                    {item.label}
                  </span>
                  {/* Tooltip for collapsed state */}
                  {!isOpen && (
                    <div className="hidden lg:block absolute left-full ml-4 px-3 py-2 bg-slate-800 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-xl">
                      {item.label}
                    </div>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700/50">
        <NavLink to="/settings" className="flex items-center gap-3 px-3 py-3 rounded-xl text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 transition-colors group">
          <Settings size={22} className="shrink-0" />
          <span className={`font-medium whitespace-nowrap transition-opacity ${!isOpen && 'lg:hidden'}`}>Settings</span>
        </NavLink>
        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors group mt-1">
          <LogOut size={22} className="shrink-0" />
          <span className={`font-medium whitespace-nowrap transition-opacity ${!isOpen && 'lg:hidden'}`}>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
