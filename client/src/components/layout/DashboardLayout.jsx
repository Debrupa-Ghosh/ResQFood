import React, { useState } from 'react';
import { Menu, Search, Bell } from 'lucide-react';
import Sidebar from './Sidebar';
import { useAuth } from '../../hooks/useAuth';

/**
 * @typedef {Object} DashboardLayoutProps
 * @property {React.ReactNode} children
 * @property {string} [title]
 */

const DashboardLayout = ({ children, title }) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Desktop Sidebar is fixed, so we just render it. It handles its own positioning. */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar overlay */}
      {mobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-text/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}
      
      {/* Mobile Sidebar wrapper */}
      <div className={`fixed inset-y-0 left-0 transform ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 z-40 lg:hidden`}>
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 transition-all duration-300 lg:pl-72">
        {/* Top Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-border-light sticky top-0 z-20 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              className="p-2 -ml-2 text-text-secondary hover:bg-surface-hover rounded-lg lg:hidden"
              onClick={() => setMobileSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-semibold text-text hidden sm:block">{title}</h1>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search - Expandable on mobile, full on desktop */}
            <div className="relative group hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2 bg-bg border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all w-48 lg:w-64"
              />
            </div>
            
            <button className="md:hidden p-2 text-text-secondary hover:bg-surface-hover rounded-full transition-colors">
              <Search size={20} />
            </button>

            {/* Notifications */}
            <div className="relative">
              <button className="p-2 text-text-secondary hover:bg-surface-hover hover:text-text rounded-full transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full ring-2 ring-white"></span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          {/* Mobile title */}
          {title && <h1 className="text-2xl font-bold text-text mb-6 sm:hidden">{title}</h1>}
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
