import React, { useState, useRef, useEffect } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  ChevronRight, 
  Clock, 
  Menu, 
  User, 
  Settings, 
  LogOut, 
  X,
  ShieldCheck,
  AlertTriangle,
  Zap,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const {
    activeTab,
    setActiveTab,
    searchTerm,
    setSearchTerm,
    currentTime,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    clearAllNotifications,
    mobileSidebarOpen,
    setMobileSidebarOpen,
    settings,
    setSettings
  } = useDashboard();

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadNotifs = notifications.filter(n => !n.read);
  const unreadCount = unreadNotifs.length;

  const toggleTheme = () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
    setSettings(prev => ({ ...prev, theme: nextTheme }));
    
    // Toggle body background
    if (nextTheme === 'light') {
      document.body.classList.add('light-mode-body');
      document.body.classList.remove('bg-zinc-950');
    } else {
      document.body.classList.remove('light-mode-body');
      document.body.classList.add('bg-zinc-950');
    }
  };

  const getNotifIcon = (category) => {
    switch (category) {
      case 'User':
        return <User size={14} className="text-brand-cyan" />;
      case 'Workflow':
        return <Zap size={14} className="text-brand-emerald" />;
      case 'AI':
        return <ShieldCheck size={14} className="text-brand-indigo" />;
      case 'Security':
        return <AlertTriangle size={14} className="text-brand-rose" />;
      default:
        return <Info size={14} className="text-brand-amber" />;
    }
  };

  return (
    <header className="sticky top-0 bg-zinc-950/70 backdrop-blur-md border-b border-zinc-900/60 h-16 flex items-center justify-between px-4 md:px-8 z-20 select-none">
      {/* Breadcrumbs & Mobile Hamburg */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-1.5 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white bg-zinc-900/40 hover:bg-zinc-800 lg:hidden transition"
        >
          <Menu size={20} />
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-zinc-500">
          <span>Platform</span>
          <ChevronRight size={12} className="text-zinc-700" />
          <span className="text-brand-cyan glow-text">{activeTab}</span>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="hidden md:flex items-center w-80 relative">
        <Search className="absolute left-3 text-zinc-500" size={16} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={`Search ${activeTab.toLowerCase()}...`}
          className="w-full bg-zinc-900/60 hover:bg-zinc-900/80 focus:bg-zinc-900/100 border border-zinc-800/80 focus:border-zinc-700 rounded-xl pl-10 pr-4 py-1.5 text-sm text-zinc-200 placeholder-zinc-500 outline-none transition duration-300"
        />
        {searchTerm && (
          <button 
            onClick={() => setSearchTerm('')} 
            className="absolute right-3 text-zinc-500 hover:text-white text-xs"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Action Widgets */}
      <div className="flex items-center gap-4">
        {/* Live Clock */}
        <div className="hidden lg:flex items-center gap-2 bg-zinc-900/40 border border-zinc-900 px-3 py-1.5 rounded-xl text-zinc-400 font-mono text-xs">
          <Clock size={14} className="text-brand-cyan" />
          <span>{currentTime}</span>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl border border-zinc-800 hover:border-zinc-700 bg-zinc-900/40 hover:bg-zinc-800/80 text-zinc-400 hover:text-zinc-200 transition duration-300"
          title={`Switch to ${settings.theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {settings.theme === 'dark' ? <Sun size={18} className="text-brand-amber animate-pulse-slow" /> : <Moon size={18} className="text-brand-indigo" />}
        </button>

        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className={`p-2 rounded-xl border border-zinc-800 hover:border-zinc-700 bg-zinc-900/40 hover:bg-zinc-800/80 text-zinc-400 hover:text-zinc-200 transition duration-300 relative ${notifOpen ? 'border-brand-indigo bg-zinc-900 text-white' : ''}`}
          >
            <Bell size={18} className={unreadCount > 0 ? 'animate-bounce' : ''} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-rose text-[9px] font-bold text-white rounded-full flex items-center justify-center shadow-[0_0_8px_rgba(244,63,94,0.6)]">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-3 w-80 sm:w-96 glass-panel border border-zinc-800 rounded-2xl shadow-2xl p-4 overflow-hidden z-50"
              >
                <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Notifications</h3>
                    <p className="text-[10px] text-zinc-500">{unreadCount} unread alerts</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <button 
                        onClick={markAllNotificationsRead}
                        className="text-[10px] text-brand-cyan hover:underline font-semibold"
                      >
                        Mark all read
                      </button>
                    )}
                    <button 
                      onClick={clearAllNotifications}
                      className="text-[10px] text-zinc-500 hover:text-brand-rose hover:underline font-semibold"
                    >
                      Clear all
                    </button>
                  </div>
                </div>

                <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                  {notifications.length === 0 ? (
                    <div className="py-8 text-center">
                      <p className="text-xs text-zinc-500">Inbox is empty</p>
                    </div>
                  ) : (
                    notifications.map(notif => (
                      <div 
                        key={notif.id}
                        onClick={() => markNotificationRead(notif.id)}
                        className={`p-2.5 rounded-xl border border-zinc-900/60 flex items-start gap-3 cursor-pointer transition ${notif.read ? 'bg-transparent opacity-60' : 'bg-zinc-900/40 hover:bg-zinc-900/80 border-zinc-800/40'}`}
                      >
                        <div className={`mt-0.5 p-1 rounded-md bg-zinc-800/80 border border-zinc-700/60`}>
                          {getNotifIcon(notif.category)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-zinc-200 font-medium leading-relaxed break-words">{notif.message}</p>
                          <span className="text-[9px] text-zinc-500 font-mono mt-1 block">{notif.time}</span>
                        </div>
                        {!notif.read && (
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0 mt-2" />
                        )}
                      </div>
                    ))
                  )}
                </div>
                
                <div className="border-t border-zinc-900 pt-3 mt-3 text-center">
                  <button 
                    onClick={() => {
                      setActiveTab('Notifications');
                      setNotifOpen(false);
                    }}
                    className="text-xs text-brand-indigo hover:text-brand-cyan font-medium transition"
                  >
                    View all notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1.5 rounded-xl border border-zinc-900 hover:border-zinc-800 bg-zinc-900/30 hover:bg-zinc-900/70 transition duration-300"
          >
            <img 
              src={settings.profile.avatar} 
              alt="Avatar" 
              className="w-7 h-7 rounded-lg object-cover ring-2 ring-brand-indigo/20"
            />
            <span className="hidden sm:inline text-xs font-semibold text-zinc-300 pr-1">{settings.profile.name}</span>
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-3 w-56 glass-panel border border-zinc-800 rounded-2xl shadow-2xl p-2 z-50"
              >
                <div className="px-3 py-2 border-b border-zinc-900 mb-1.5">
                  <p className="text-xs font-semibold text-white">{settings.profile.name}</p>
                  <p className="text-[10px] text-zinc-500 font-medium mt-0.5 truncate">{settings.profile.email}</p>
                </div>

                <div className="space-y-0.5">
                  <button
                    onClick={() => {
                      setActiveTab('Settings');
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-zinc-400 hover:text-white hover:bg-zinc-900/60 transition duration-200"
                  >
                    <User size={14} className="text-zinc-500" />
                    <span>My Profile</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('Settings');
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-zinc-400 hover:text-white hover:bg-zinc-900/60 transition duration-200"
                  >
                    <Settings size={14} className="text-zinc-500" />
                    <span>Account Settings</span>
                  </button>
                </div>

                <div className="border-t border-zinc-900 mt-1.5 pt-1.5 pb-0.5">
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      if (window.confirm('Are you sure you want to logout?')) {
                        window.location.reload();
                      }
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-brand-rose hover:bg-brand-rose/10 transition duration-200"
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
