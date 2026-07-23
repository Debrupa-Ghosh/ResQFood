import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  List, 
  Calendar, 
  BarChart2, 
  User, 
  CheckCircle, 
  History, 
  ShieldCheck, 
  Users, 
  Database,
  LogOut,
  Leaf,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavItems = () => {
    if (!user) return [];

    switch (user.role) {
      case ROLES.DONOR:
        return [
          { name: 'Dashboard', path: '/donor/dashboard', icon: LayoutDashboard },
          { name: 'New Donation', path: '/donor/new-donation', icon: PlusCircle },
          { name: 'My Donations', path: '/donor/donations', icon: List },
          { name: 'Scheduled', path: '/donor/scheduled', icon: Calendar },
          { name: 'Analytics', path: '/donor/analytics', icon: BarChart2 },
          { name: 'Profile', path: '/donor/profile', icon: User },
        ];
      case ROLES.NGO:
        return [
          { name: 'Dashboard', path: '/ngo/dashboard', icon: LayoutDashboard },
          { name: 'Available', path: '/ngo/available', icon: List },
          { name: 'Accepted', path: '/ngo/accepted', icon: CheckCircle },
          { name: 'Completed', path: '/ngo/completed', icon: History },
          { name: 'Analytics', path: '/ngo/analytics', icon: BarChart2 },
          { name: 'Profile', path: '/ngo/profile', icon: User },
        ];
      case ROLES.ADMIN:
        return [
          { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
          { name: 'Verify NGOs', path: '/admin/verify-ngos', icon: ShieldCheck },
          { name: 'Users', path: '/admin/users', icon: Users },
          { name: 'Donations', path: '/admin/donations', icon: Database },
          { name: 'Analytics', path: '/admin/analytics', icon: BarChart2 },
          { name: 'ML Performance', path: '/admin/ml-performance', icon: BarChart2 },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();
  const sidebarWidth = collapsed ? 'w-20' : 'w-72';

  return (
    <aside className={`fixed top-0 left-0 h-full bg-surface border-r border-border-light flex flex-col transition-all duration-300 z-40 ${sidebarWidth}`}>
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-border-light">
        <div className={`flex items-center gap-2 overflow-hidden ${collapsed ? 'justify-center w-full' : ''}`}>
          <div className="bg-primary/10 p-2 rounded-xl text-primary flex-shrink-0">
            <Leaf size={24} />
          </div>
          {!collapsed && <span className="text-xl font-bold text-text truncate">ResQFood</span>}
        </div>
        {!collapsed && (
          <button 
            onClick={() => setCollapsed(true)}
            className="p-1.5 text-text-secondary hover:bg-surface-hover rounded-lg transition-colors hidden lg:block"
          >
            <ChevronLeft size={20} />
          </button>
        )}
      </div>

      {collapsed && (
        <button 
          onClick={() => setCollapsed(false)}
          className="absolute -right-3 top-20 bg-white border border-border rounded-full p-1 shadow-sm text-text-secondary hover:text-primary z-50 hidden lg:block"
        >
          <ChevronRight size={14} />
        </button>
      )}

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-1.5 scrollbar-hide">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors relative group
              ${isActive 
                ? 'bg-emerald-50 text-emerald-700 font-medium' 
                : 'text-text-secondary hover:bg-surface-hover hover:text-text'
              }
            `}
            title={collapsed ? item.name : undefined}
          >
            {({ isActive }) => (
              <>
                {isActive && !collapsed && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full" />
                )}
                <item.icon size={20} className={`flex-shrink-0 ${isActive ? 'text-primary' : ''}`} />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </>
            )}
          </NavLink>
        ))}
      </div>

      {/* User Section */}
      <div className="p-4 border-t border-border-light mt-auto">
        <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold flex-shrink-0">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text truncate">{user?.name || 'User Name'}</p>
              <p className="text-xs text-text-secondary capitalize truncate">{user?.role || 'Role'}</p>
            </div>
          )}
        </div>
        
        <button
          onClick={handleLogout}
          className={`mt-4 flex items-center gap-2 text-text-secondary hover:text-danger transition-colors w-full ${
            collapsed ? 'justify-center p-2' : 'px-2 py-2'
          }`}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut size={18} />
          {!collapsed && <span className="text-sm font-medium">Log Out</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
