import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Bell, 
  User, 
  Zap, 
  Cpu, 
  ShieldCheck, 
  AlertTriangle, 
  Trash2, 
  CheckSquare, 
  Check, 
  X,
  Search,
  Inbox
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Notifications = () => {
  const { 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead, 
    deleteNotification, 
    clearAllNotifications 
  } = useDashboard();

  const [activeFilter, setActiveFilter] = useState('All');
  const [localSearch, setLocalSearch] = useState('');

  // Filter categories
  const categories = ['All', 'User', 'AI', 'Workflow', 'System', 'Security'];

  const filteredNotifs = notifications.filter(notif => {
    const matchesCategory = activeFilter === 'All' || notif.category === activeFilter;
    const matchesSearch = notif.message.toLowerCase().includes(localSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getNotifStyles = (category) => {
    switch (category) {
      case 'User':
        return { icon: User, color: 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20' };
      case 'Workflow':
        return { icon: Zap, color: 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20' };
      case 'AI':
        return { icon: Cpu, color: 'text-brand-indigo bg-brand-indigo/10 border-brand-indigo/20' };
      case 'Security':
        return { icon: AlertTriangle, color: 'text-brand-rose bg-brand-rose/10 border-brand-rose/20' };
      default:
        return { icon: Bell, color: 'text-brand-amber bg-brand-amber/10 border-brand-amber/20' };
    }
  };

  return (
    <div className="space-y-8 select-none">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white m-0">Alert Console</h2>
          <p className="text-zinc-500 text-sm mt-1">Review, filter, and purge administrative alerts and security audits.</p>
        </div>

        {/* Global actions */}
        <div className="flex gap-2 self-start sm:self-center">
          <button 
            onClick={markAllNotificationsRead}
            disabled={notifications.filter(n => !n.read).length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 rounded-xl text-xs font-bold text-zinc-400 hover:text-white transition disabled:opacity-50"
          >
            <CheckSquare size={14} />
            <span>Mark all read</span>
          </button>
          
          <button 
            onClick={clearAllNotifications}
            disabled={notifications.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-900/50 hover:bg-brand-rose/10 border border-transparent hover:border-brand-rose/20 rounded-xl text-xs font-bold text-zinc-500 hover:text-brand-rose transition disabled:opacity-50"
          >
            <Trash2 size={14} />
            <span>Clear inbox</span>
          </button>
        </div>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        
        {/* Left Filters Box */}
        <div className="space-y-4">
          <div className="glass-panel p-4 border-zinc-800/80 space-y-3">
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Filter Category</h3>
            
            <div className="space-y-1">
              {categories.map(cat => {
                const count = cat === 'All' 
                  ? notifications.length 
                  : notifications.filter(n => n.category === cat).length;
                const isSelected = activeFilter === cat;

                return (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold text-xs border transition duration-200 ${
                      isSelected 
                        ? 'bg-zinc-900 text-white border-brand-indigo/60 shadow-[0_0_10px_rgba(99,102,241,0.1)]' 
                        : 'bg-transparent border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
                    }`}
                  >
                    <span>{cat} alerts</span>
                    <span className={`px-1.5 py-0.2 rounded font-mono text-[10px] ${
                      isSelected ? 'bg-brand-indigo text-white' : 'bg-zinc-900 text-zinc-500'
                    }`}>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Notifications List Panel */}
        <div className="xl:col-span-3 space-y-4">
          {/* List Toolbar search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
            <input
              type="text"
              placeholder="Search notifications message..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full bg-zinc-900/40 border border-zinc-800/80 focus:border-zinc-700 pl-10 pr-4 py-2 rounded-xl text-sm outline-none transition"
            />
          </div>

          {/* List items */}
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {filteredNotifs.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-panel p-12 text-center border-zinc-850 flex flex-col items-center justify-center space-y-3"
                >
                  <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-full text-zinc-500">
                    <Inbox size={32} />
                  </div>
                  <h4 className="text-sm font-semibold text-zinc-300">Clean Inbox</h4>
                  <p className="text-xs text-zinc-500 max-w-xs leading-relaxed">No alerts matching filter criteria in memory.</p>
                </motion.div>
              ) : (
                filteredNotifs.map(notif => {
                  const styles = getNotifStyles(notif.category);
                  const Icon = styles.icon;

                  return (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className={`glass-panel p-4 border-zinc-800/80 hover:border-zinc-700 flex items-start gap-4 ${
                        notif.read ? 'opacity-55 hover:opacity-80 bg-zinc-950/20' : 'bg-zinc-900/40'
                      }`}
                    >
                      {/* Icon */}
                      <div className={`p-2 rounded-xl border ${styles.color} shrink-0`}>
                        <Icon size={16} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider font-mono">{notif.category}</span>
                          <span className="text-[10px] text-zinc-500 font-mono font-semibold">{notif.time}</span>
                        </div>
                        <p className="text-sm text-zinc-200 font-semibold mt-1 leading-relaxed break-words">{notif.message}</p>
                      </div>

                      {/* Item Actions */}
                      <div className="flex items-center gap-1.5 shrink-0 self-center pl-2">
                        {!notif.read && (
                          <button
                            onClick={() => markNotificationRead(notif.id)}
                            className="p-1.5 rounded-lg border border-zinc-800 hover:border-brand-emerald bg-zinc-900/60 hover:bg-brand-emerald/10 hover:text-brand-emerald text-zinc-400 transition"
                            title="Mark as read"
                          >
                            <Check size={14} />
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notif.id)}
                          className="p-1.5 rounded-lg border border-zinc-800 hover:border-brand-rose bg-zinc-900/60 hover:bg-brand-rose/10 hover:text-brand-rose text-zinc-400 transition"
                          title="Purge alert"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Notifications;
