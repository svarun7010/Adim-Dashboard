import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  LayoutDashboard, 
  Users, 
  Bot, 
  Workflow, 
  TrendingUp, 
  FileText, 
  Bell, 
  History, 
  Activity, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = () => {
  const { 
    activeTab, 
    setActiveTab, 
    sidebarCollapsed, 
    setSidebarCollapsed,
    mobileSidebarOpen,
    setMobileSidebarOpen,
    settings
  } = useDashboard();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'User Management', icon: Users },
    { name: 'AI Monitoring', icon: Bot },
    { name: 'n8n Automation', icon: Workflow },
    { name: 'Analytics', icon: TrendingUp },
    { name: 'Reports', icon: FileText },
    { name: 'Notifications', icon: Bell, badge: 'unreadCount' },
    { name: 'Activity Logs', icon: History },
    { name: 'System Health', icon: Activity },
    { name: 'Settings', icon: Settings },
  ];

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out from the platform?')) {
      alert('Logged out! (Demo reset - refresh page to restart)');
      window.location.reload();
    }
  };

  const sidebarWidth = sidebarCollapsed ? 'w-20' : 'w-64';

  const renderNavList = () => {
    return menuItems.map((item) => {
      const Icon = item.icon;
      const isActive = activeTab === item.name;

      return (
        <button
          key={item.name}
          onClick={() => {
            setActiveTab(item.name);
            setMobileSidebarOpen(false); // Close on mobile navigation
          }}
          className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 relative group overflow-hidden ${
            isActive 
              ? 'text-white bg-zinc-900 border border-zinc-800 shadow-[0_0_15px_rgba(99,102,241,0.15)]' 
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50 border border-transparent'
          }`}
        >
          {/* Active Gradient Side Glow Indicator */}
          {isActive && (
            <motion.div 
              layoutId="activeGlow"
              className="absolute left-0 top-1/4 bottom-1/4 w-[3px] rounded-r bg-gradient-to-b from-brand-cyan to-brand-indigo"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}

          <div className={`p-1.5 rounded-lg ${isActive ? 'bg-gradient-to-tr from-brand-indigo/25 to-brand-cyan/20 text-brand-cyan border border-brand-indigo/30' : 'text-zinc-400 group-hover:text-zinc-200'}`}>
            <Icon size={20} />
          </div>

          <AnimatePresence mode="wait">
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
                className="font-medium text-sm whitespace-nowrap"
              >
                {item.name}
              </motion.span>
            )}
          </AnimatePresence>

          {/* Collapsed Tooltip */}
          {sidebarCollapsed && (
            <div className="absolute left-22 bg-zinc-950 text-white border border-zinc-800 text-xs px-3 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:left-24 transition-all duration-250 z-50 shadow-xl font-medium whitespace-nowrap">
              {item.name}
            </div>
          )}
        </button>
      );
    });
  };

  return (
    <>
      {/* Mobile Sidebar Slide Drawer */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-zinc-950 border-r border-zinc-800 p-6 z-50 flex flex-col justify-between lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-indigo to-brand-cyan flex items-center justify-center text-black font-extrabold text-lg shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                      F
                    </div>
                    <div>
                      <h1 className="text-base font-bold tracking-tight text-white m-0">FinanceAI</h1>
                      <p className="text-[10px] text-zinc-500 font-medium">Control Plane</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setMobileSidebarOpen(false)}
                    className="p-1.5 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white bg-zinc-900/60 hover:bg-zinc-800 transition"
                  >
                    <X size={18} />
                  </button>
                </div>

                <nav className="space-y-1.5">
                  {renderNavList()}
                </nav>
              </div>

              <div>
                <div className="border-t border-zinc-900 pt-4 mb-4">
                  <div className="flex items-center gap-3 p-2 rounded-xl">
                    <img 
                      src={settings.profile.avatar} 
                      alt="Avatar" 
                      className="w-10 h-10 rounded-xl object-cover ring-2 ring-brand-indigo/40"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">{settings.profile.name}</p>
                      <p className="text-xs text-zinc-500 font-medium">{settings.profile.role}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-brand-rose hover:bg-brand-rose/10 border border-transparent hover:border-brand-rose/20 transition duration-300 font-medium text-sm"
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Persistent Sidebar */}
      <motion.aside
        animate={{ width: sidebarCollapsed ? 80 : 256 }}
        transition={{ type: 'spring', damping: 20, stiffness: 150 }}
        className={`hidden lg:flex flex-col justify-between shrink-0 h-screen sticky top-0 bg-zinc-950/80 backdrop-blur-md border-r border-zinc-900 p-4 select-none z-30`}
      >
        <div>
          {/* Logo Brand Section */}
          <div className="flex items-center justify-between mb-8 px-2 py-1">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-indigo to-brand-cyan shrink-0 flex items-center justify-center text-zinc-950 font-black text-lg shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                F
              </div>
              {!sidebarCollapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <h1 className="text-base font-bold tracking-tight text-white m-0">FinanceAI</h1>
                  <p className="text-[10px] text-zinc-500 font-semibold tracking-wider uppercase">Control Plane</p>
                </motion.div>
              )}
            </div>
            
            {/* Collapse toggle button */}
            {!sidebarCollapsed ? (
              <button 
                onClick={() => setSidebarCollapsed(true)}
                className="p-1.5 rounded-lg border border-zinc-900 text-zinc-400 hover:text-white bg-zinc-900/50 hover:bg-zinc-800/80 transition"
              >
                <ChevronLeft size={14} />
              </button>
            ) : (
              <button 
                onClick={() => setSidebarCollapsed(false)}
                className="mx-auto p-1.5 rounded-lg border border-zinc-900 text-zinc-400 hover:text-white bg-zinc-900/50 hover:bg-zinc-800/80 transition"
              >
                <ChevronRight size={14} />
              </button>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {renderNavList()}
          </nav>
        </div>

        {/* Footer Admin Card */}
        <div className="space-y-4">
          <div className={`border-t border-zinc-900 pt-4 ${sidebarCollapsed ? 'flex justify-center' : ''}`}>
            <div 
              onClick={() => setActiveTab('Settings')}
              className={`flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-900/50 border border-transparent hover:border-zinc-800/50 transition duration-300 cursor-pointer ${sidebarCollapsed ? 'justify-center w-12 h-12 p-0' : ''}`}
            >
              <img 
                src={settings.profile.avatar} 
                alt="Avatar" 
                className="w-9 h-9 rounded-xl object-cover ring-2 ring-brand-indigo/30"
              />
              {!sidebarCollapsed && (
                <div className="overflow-hidden">
                  <p className="text-xs font-semibold text-white truncate">{settings.profile.name}</p>
                  <p className="text-[10px] text-zinc-500 font-medium truncate">{settings.profile.role}</p>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handleLogout}
            className={`w-full flex items-center rounded-xl text-brand-rose hover:bg-brand-rose/10 border border-transparent hover:border-brand-rose/20 transition duration-300 font-medium text-sm ${
              sidebarCollapsed ? 'justify-center py-3' : 'px-4 py-3 gap-4'
            }`}
          >
            <LogOut size={20} />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
