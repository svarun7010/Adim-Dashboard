import React from 'react';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import DashboardOverview from './views/DashboardOverview';
import UserManagement from './views/UserManagement';
import AIMonitoring from './views/AIMonitoring';
import N8NAutomation from './views/N8NAutomation';
import Analytics from './views/Analytics';
import Reports from './views/Reports';
import Notifications from './views/Notifications';
import ActivityLogs from './views/ActivityLogs';
import SystemHealth from './views/SystemHealth';
import Settings from './views/Settings';
import { motion, AnimatePresence } from 'framer-motion';

const AppContent = () => {
  const { activeTab, settings } = useDashboard();

  // Route active page view component
  const renderActiveView = () => {
    switch (activeTab) {
      case 'Dashboard':
        return <DashboardOverview />;
      case 'User Management':
        return <UserManagement />;
      case 'AI Monitoring':
        return <AIMonitoring />;
      case 'n8n Automation':
        return <N8NAutomation />;
      case 'Analytics':
        return <Analytics />;
      case 'Reports':
        return <Reports />;
      case 'Notifications':
        return <Notifications />;
      case 'Activity Logs':
        return <ActivityLogs />;
      case 'System Health':
        return <SystemHealth />;
      case 'Settings':
        return <Settings />;
      default:
        return <DashboardOverview />;
    }
  };

  const isDark = settings.theme === 'dark';

  return (
    <div className={`min-h-screen flex w-full relative transition-colors duration-300 ${
      isDark ? 'bg-zinc-950 text-zinc-100' : 'light-mode-body bg-zinc-50 text-zinc-900'
    }`}>
      
      {/* SaaS Grid Overlay for Vercel/Stripe grid background aesthetic */}
      <div className="absolute inset-0 grid-bg opacity-100 pointer-events-none z-0" />
      
      {/* Background glow flares */}
      <div className="absolute inset-0 radial-glow pointer-events-none z-0" />
      <div className="absolute inset-0 radial-glow-cyan pointer-events-none z-0" />
      <div className="absolute inset-0 radial-glow-purple pointer-events-none z-0" />

      {/* Collapsible Left Sidebar */}
      <Sidebar />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        
        {/* Sticky Top Navigation Bar */}
        <Navbar />

        {/* Scrollable Main Page Panel */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2, ease: 'easeInOut' }}
                className="w-full"
              >
                {renderActiveView()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <DashboardProvider>
      <AppContent />
    </DashboardProvider>
  );
}

export default App;
