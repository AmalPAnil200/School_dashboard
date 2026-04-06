import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';

const Navbar = ({ toggleSidebar }) => {
  return (
    <header className="h-20 glass-panel sticky top-0 z-30 flex items-center justify-between px-4 lg:px-8 border-b border-t-0 border-x-0 border-slate-700/50">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <Menu size={24} />
        </button>
        
        <div className="hidden md:flex items-center gap-2 bg-slate-900/50 border border-slate-700/50 px-4 py-2.5 rounded-full w-96 focus-within:border-indigo-500/50 focus-within:ring-1 focus-within:ring-indigo-500/50 transition-all">
          <Search size={20} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search students, teachers, or classes..." 
            className="bg-transparent border-none outline-none text-sm text-slate-200 placeholder:text-slate-500 w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 lg:gap-6">
        <button className="relative p-2 rounded-full hover:bg-slate-800 transition-colors text-slate-400 hover:text-white">
          <Bell size={22} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-[#0f172a]"></span>
        </button>
        
        <div className="h-8 w-px bg-slate-700/50 hidden sm:block"></div>
        
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-sm font-semibold text-slate-200 group-hover:text-indigo-400 transition-colors">Admin User</span>
            <span className="text-xs text-slate-500">Principal</span>
          </div>
          <img 
            src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=6366f1" 
            alt="Profile" 
            className="w-10 h-10 rounded-full border-2 border-indigo-500/30 object-cover"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
