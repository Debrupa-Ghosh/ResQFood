import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Check, Info, AlertTriangle, CheckCircle, Package } from 'lucide-react';
import { formatRelativeTime } from '../../utils/formatters';

const mockNotifications = [
  { id: 1, type: 'success', title: 'Donation Accepted', message: 'Helping Hands NGO accepted your food donation.', time: new Date(Date.now() - 1000 * 60 * 30).toISOString(), read: false },
  { id: 2, type: 'info', title: 'New Match Found', message: 'We found 3 NGOs for your recent donation.', time: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), read: false },
  { id: 3, type: 'warning', title: 'Food Expiring Soon', message: 'Your donation #1024 is expiring in 2 hours.', time: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), read: true },
];

const NotificationPanel = () => {
  const [notifications, setNotifications] = useState(mockNotifications);
  
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle size={18} className="text-emerald-500" />;
      case 'warning': return <AlertTriangle size={18} className="text-amber-500" />;
      case 'info': return <Info size={18} className="text-blue-500" />;
      default: return <Package size={18} className="text-text-secondary" />;
    }
  };

  return (
    <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-border overflow-hidden z-50 origin-top-right">
      <div className="flex items-center justify-between p-4 border-b border-border-light bg-surface">
        <h3 className="font-semibold text-text flex items-center gap-2">
          Notifications
          {unreadCount > 0 && (
            <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {unreadCount}
            </span>
          )}
        </h3>
        {unreadCount > 0 && (
          <button 
            onClick={markAllRead}
            className="text-xs text-primary hover:text-emerald-700 font-medium transition-colors"
          >
            Mark all read
          </button>
        )}
      </div>

      <div className="max-h-[400px] overflow-y-auto">
        <AnimatePresence>
          {notifications.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="p-8 text-center text-text-secondary flex flex-col items-center"
            >
              <Bell size={32} className="opacity-20 mb-3" />
              <p>No new notifications</p>
            </motion.div>
          ) : (
            notifications.map((notif) => (
              <motion.div
                key={notif.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`p-4 border-b border-border-light hover:bg-surface-hover transition-colors cursor-pointer flex gap-3 ${notif.read ? 'opacity-70' : 'bg-emerald-50/30'}`}
              >
                <div className="shrink-0 mt-1">
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1">
                  <h4 className={`text-sm ${notif.read ? 'font-medium' : 'font-semibold'} text-text mb-0.5`}>
                    {notif.title}
                  </h4>
                  <p className="text-sm text-text-secondary mb-1">
                    {notif.message}
                  </p>
                  <span className="text-xs text-text-secondary">
                    {formatRelativeTime(notif.time)}
                  </span>
                </div>
                {!notif.read && (
                  <div className="shrink-0 flex items-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                )}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
      
      {notifications.length > 0 && (
        <div className="p-3 border-t border-border-light bg-surface text-center">
          <button className="text-sm font-medium text-text hover:text-primary transition-colors">
            View all notifications
          </button>
        </div>
      )}
    </div>
  );
};

export default NotificationPanel;
