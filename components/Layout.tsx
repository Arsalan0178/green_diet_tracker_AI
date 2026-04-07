
import React from 'react';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
  onSearch?: (query: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, onSearch }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="sticky top-0 z-50 glass border-b border-emerald-100 shadow-sm px-4 md:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 green-gradient rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-200">
              G
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-green-500 hidden sm:inline">
              GreenDiet
            </span>
          </div>

          <div className="relative hidden md:block">
            <input 
              type="text" 
              placeholder="Search health info..." 
              onChange={(e) => onSearch?.(e.target.value)}
              className="w-64 lg:w-96 px-5 py-2 rounded-full bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium transition-all"
            />
            <span className="absolute right-4 top-2.5 text-slate-400">🔍</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="hidden md:inline text-sm font-medium text-slate-600">Hi, {user.username}</span>
              <button 
                onClick={onLogout}
                className="px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
              >
                Sign Out
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-slate-400 hidden sm:inline">Welcome Guest</span>
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-400">👤</div>
            </div>
          )}
        </div>
      </nav>

      <div className="md:hidden px-4 py-3 bg-white border-b border-slate-100">
        <input 
          type="text" 
          placeholder="Search health info..." 
          onChange={(e) => onSearch?.(e.target.value)}
          className="w-full px-5 py-2 rounded-full bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium"
        />
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        {children}
      </main>

      <footer className="py-8 border-t border-slate-200 bg-white text-center text-slate-400 text-sm">
        © 2025 Green Diet Tracker • Modern Workflow Powered
      </footer>
    </div>
  );
};

export default Layout;
