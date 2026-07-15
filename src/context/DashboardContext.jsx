import React, { createContext, useState, useEffect, useContext } from 'react';

const DashboardContext = createContext();

export const useDashboard = () => useContext(DashboardContext);

export const DashboardProvider = ({ children }) => {
  // Navigation
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Clock
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // System Health
  const [systemHealth, setSystemHealth] = useState({
    apiStatus: 'Online',
    dbStatus: 'Connected',
    aiStatus: 'Running',
    n8nStatus: 'Healthy',
    serverUptime: '99.9%',
    cpuUsage: 42,
    memoryUsage: 63,
    diskUsage: 28,
  });

  // Settings
  const [settings, setSettings] = useState({
    profile: {
      name: 'Varun Sharma',
      email: 'varun@financeai.io',
      role: 'Super Admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
    },
    theme: 'dark',
    aiConfig: {
      defaultModel: 'Claude 3.5 Sonnet',
      temperature: 0.5,
      maxTokens: 2048,
      systemPrompt: 'You are an elite, highly conservative financial advisor AI. Focus on asset allocation, tax efficiency, and long-term compound growth.',
    },
    apiKeys: [
      { id: 1, name: 'Production LLM Key', key: 'sk-proj-••••••••••••v9X4', status: 'Active', created: '2026-01-10' },
      { id: 2, name: 'n8n Webhook Secret', key: 'whsec-••••••••••••Ab91', status: 'Active', created: '2026-02-18' },
      { id: 3, name: 'Stripe Billing Sync', key: 'rk_live_••••••••••••55T9', status: 'Inactive', created: '2026-05-04' }
    ],
    security: {
      mfaEnabled: true,
      sessionTimeout: '30 mins',
      ipWhitelist: '192.168.1.1, 10.0.0.8',
    },
    notifications: {
      emailAlerts: true,
      slackAlerts: true,
      failedWorkflowsOnly: false,
    },
    preferences: {
      refreshRate: '5 seconds',
      backupSchedule: 'Daily',
    }
  });

  // Users initial mock data
  const [users, setUsers] = useState([
    { id: 1, name: 'Aarav Mehta', email: 'aarav.mehta@gmail.com', role: 'Premium User', status: 'Active', joinedDate: '2026-03-12', lastLogin: '2026-07-15 05:40', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80' },
    { id: 2, name: 'Priya Sharma', email: 'priya.sharma@yahoo.com', role: 'Advisor', status: 'Active', joinedDate: '2026-04-01', lastLogin: '2026-07-15 06:02', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80' },
    { id: 3, name: 'Kabir Kapoor', email: 'kabir.k@fintech.io', role: 'Premium User', status: 'Active', joinedDate: '2026-01-20', lastLogin: '2026-07-14 18:22', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80' },
    { id: 4, name: 'Ananya Goel', email: 'ananya.goel@outlook.com', role: 'Free User', status: 'Suspended', joinedDate: '2026-05-15', lastLogin: '2026-06-30 11:15', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&h=80&q=80' },
    { id: 5, name: 'Rohan Malhotra', email: 'rohan.m@growthcap.in', role: 'Premium User', status: 'Active', joinedDate: '2026-02-10', lastLogin: '2026-07-15 01:30', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&h=80&q=80' },
    { id: 6, name: 'Sneha Patel', email: 'sneha.patel@rediffmail.com', role: 'Free User', status: 'Active', joinedDate: '2026-06-02', lastLogin: '2026-07-14 23:45', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80' }
  ]);

  // Notifications initial mock data
  const [notifications, setNotifications] = useState([
    { id: 1, category: 'User', message: 'New premium user registered: Rohan Malhotra', time: '2 min ago', read: false },
    { id: 2, category: 'Workflow', message: 'Workflow "Stripe Invoicing Sync" completed successfully', time: '5 min ago', read: false },
    { id: 3, category: 'AI', message: 'AI Request processed: "Retirement Portfolio Allocation" (1.1s)', time: '10 min ago', read: true },
    { id: 4, category: 'System', message: 'CPU usage spiked above 85% on node-2', time: '15 min ago', read: false },
    { id: 5, category: 'Security', message: 'Failed admin login attempt from IP 203.0.113.50', time: '1 hour ago', read: false },
    { id: 6, category: 'Workflow', message: 'Workflow "Weekly Portfolio Analytics" failed execution', time: '2 hours ago', read: true }
  ]);

  // Activity Logs
  const [activityLogs, setActivityLogs] = useState([
    { id: 1, time: '10:30', event: 'User registered: Rohan Malhotra', status: 'Success', category: 'User' },
    { id: 2, time: '10:28', event: 'Workflow "Stripe Invoicing Sync" executed', status: 'Success', category: 'Workflow' },
    { id: 3, time: '10:15', event: 'API error response from OpenAI model endpoint', status: 'Failed', category: 'Error' },
    { id: 4, time: '09:55', event: 'Admin login approved for Varun Sharma', status: 'Success', category: 'Admin' },
    { id: 5, time: '09:40', event: 'AI Financial advice generated for Priya Sharma', status: 'Success', category: 'AI' },
    { id: 6, time: '09:12', event: 'User "Ananya Goel" status suspended by admin', status: 'Success', category: 'Admin' }
  ]);

  // AI Monitoring stats
  const [aiMonitoring, setAiMonitoring] = useState({
    totalRequests: 48210,
    successfulResponses: 47986,
    failedResponses: 224,
    avgResponseTime: '1.2s',
    mostAskedTopic: 'Investment',
    serviceStatus: 'Optimal',
    recentRequests: [
      { id: 1, user: 'Aarav Mehta', topic: 'Mutual Funds Advice', model: 'Claude 3.5 Sonnet', tokens: 1450, time: '10:29', duration: '1.1s', status: 'Success' },
      { id: 2, user: 'Priya Sharma', topic: 'Tax Optimization Strategy', model: 'Claude 3.5 Sonnet', tokens: 1890, time: '10:25', duration: '1.4s', status: 'Success' },
      { id: 3, user: 'Rohan Malhotra', topic: 'Cryptocurrency Allocation', model: 'GPT-4o', tokens: 980, time: '10:18', duration: '0.9s', status: 'Success' },
      { id: 4, user: 'Sneha Patel', topic: 'Emergency Fund Sizing', model: 'Mistral Large', tokens: 1200, time: '10:15', duration: '1.3s', status: 'Failed' },
      { id: 5, user: 'Kabir Kapoor', topic: 'Real Estate REIT vs Physical', model: 'Llama 3.1', tokens: 2100, time: '10:02', duration: '1.5s', status: 'Success' }
    ]
  });

  // n8n Workflows Health status
  const [n8nWorkflows, setN8NWorkflows] = useState([
    { id: 1, name: 'Stripe Billing Sync', status: 'Running', successPercentage: 99.8, failedExecutions: 2, avgDuration: '450ms', lastExecution: '5 min ago', nextScheduledRun: 'In 25 mins' },
    { id: 2, name: 'User Portfolio Calculator', status: 'Running', successPercentage: 97.5, failedExecutions: 15, avgDuration: '1.2s', lastExecution: '12 min ago', nextScheduledRun: 'On Demand' },
    { id: 3, name: 'AI Advice Audit Log Sync', status: 'Running', successPercentage: 100, failedExecutions: 0, avgDuration: '320ms', lastExecution: '1 min ago', nextScheduledRun: 'Immediate' },
    { id: 4, name: 'Weekly Advisor Performance', status: 'Stopped', successPercentage: 92.4, failedExecutions: 8, avgDuration: '4.5s', lastExecution: '3 days ago', nextScheduledRun: 'Every Sunday' },
    { id: 5, name: 'Failed Workflow Auto-Retry', status: 'Running', successPercentage: 88.2, failedExecutions: 12, avgDuration: '820ms', lastExecution: '1 hour ago', nextScheduledRun: 'In 5 mins' }
  ]);

  // Statistics
  const [stats, setStats] = useState({
    totalUsers: { value: '1,254', growth: '+18%', sparkline: [1100, 1150, 1180, 1210, 1230, 1254] },
    activeUsers: { value: '942', growth: '+12%', sparkline: [820, 850, 890, 870, 910, 942] },
    aiRequestsToday: { value: '4,821', growth: '+24%', sparkline: [3500, 3900, 4100, 4300, 4600, 4821] },
    adviceGenerated: { value: '12,482', growth: '+15%', sparkline: [11000, 11300, 11600, 11900, 12200, 12482] },
    activeWorkflows: { value: '4', growth: '+8%', sparkline: [3, 3, 4, 4, 4, 4] },
    revenue: { value: '$48,250', growth: '+32%', sparkline: [35000, 38000, 41000, 43000, 46000, 48250] }
  });

  // Dynamic values helper
  const triggerNotification = (category, message) => {
    const newNotif = {
      id: Date.now(),
      category,
      message,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const addActivityLog = (event, category, status = 'Success') => {
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    const newLog = {
      id: Date.now(),
      time: timeNow,
      event,
      status,
      category
    };
    setActivityLogs(prev => [newLog, ...prev]);
  };

  // User Actions
  const addUser = (userData) => {
    const newUser = {
      id: Date.now(),
      joinedDate: new Date().toISOString().split('T')[0],
      lastLogin: 'Never',
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?auto=format&fit=crop&w=80&h=80&q=80`,
      status: 'Active',
      ...userData
    };
    setUsers(prev => [newUser, ...prev]);
    
    // Update Stats
    setStats(prev => ({
      ...prev,
      totalUsers: {
        ...prev.totalUsers,
        value: (parseInt(prev.totalUsers.value.replace(/,/g, '')) + 1).toLocaleString()
      },
      activeUsers: {
        ...prev.activeUsers,
        value: (parseInt(prev.activeUsers.value.replace(/,/g, '')) + 1).toLocaleString()
      }
    }));

    triggerNotification('User', `New user registered: ${newUser.name}`);
    addActivityLog(`User registered: ${newUser.name} (${newUser.role})`, 'User');
  };

  const editUser = (id, updatedData) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updatedData } : u));
    const targetUser = users.find(u => u.id === id);
    triggerNotification('User', `User details updated: ${targetUser ? targetUser.name : 'Unknown'}`);
    addActivityLog(`User updated: ${targetUser ? targetUser.name : 'ID ' + id}`, 'Admin');
  };

  const suspendUser = (id) => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const nextStatus = u.status === 'Active' ? 'Suspended' : 'Active';
        
        // Update stats active users count
        setStats(prevStats => {
          const activeDiff = nextStatus === 'Active' ? 1 : -1;
          const currentActive = parseInt(prevStats.activeUsers.value.replace(/,/g, ''));
          return {
            ...prevStats,
            activeUsers: {
              ...prevStats.activeUsers,
              value: (currentActive + activeDiff).toLocaleString()
            }
          };
        });

        triggerNotification('Security', `User "${u.name}" status set to ${nextStatus}`);
        addActivityLog(`User "${u.name}" status updated to ${nextStatus}`, 'Admin');
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  const deleteUser = (id) => {
    const targetUser = users.find(u => u.id === id);
    if (!targetUser) return;

    setUsers(prev => prev.filter(u => u.id !== id));
    
    // Update Stats
    setStats(prev => {
      const currentTotal = parseInt(prev.totalUsers.value.replace(/,/g, ''));
      const currentActive = parseInt(prev.activeUsers.value.replace(/,/g, ''));
      const activeDecrement = targetUser.status === 'Active' ? 1 : 0;
      return {
        ...prev,
        totalUsers: { ...prev.totalUsers, value: (currentTotal - 1).toLocaleString() },
        activeUsers: { ...prev.activeUsers, value: (currentActive - activeDecrement).toLocaleString() }
      };
    });

    triggerNotification('User', `User "${targetUser.name}" deleted from platform`);
    addActivityLog(`User "${targetUser.name}" account deleted`, 'Admin');
  };

  // Workflow Actions
  const toggleWorkflow = (id) => {
    setN8NWorkflows(prev => prev.map(w => {
      if (w.id === id) {
        const nextStatus = w.status === 'Running' ? 'Stopped' : 'Running';
        
        // Update active workflows stats
        setStats(prevStats => {
          const countDiff = nextStatus === 'Running' ? 1 : -1;
          const currentCount = parseInt(prevStats.activeWorkflows.value);
          return {
            ...prevStats,
            activeWorkflows: {
              ...prevStats.activeWorkflows,
              value: (currentCount + countDiff).toString()
            }
          };
        });

        triggerNotification('Workflow', `Workflow "${w.name}" set to ${nextStatus}`);
        addActivityLog(`Workflow "${w.name}" status changed to ${nextStatus}`, 'Workflow');
        return { ...w, status: nextStatus };
      }
      return w;
    }));
  };

  const triggerWorkflowExecution = (id) => {
    const targetWorkflow = n8nWorkflows.find(w => w.id === id);
    if (!targetWorkflow) return;

    // Simulate work
    triggerNotification('Workflow', `Workflow "${targetWorkflow.name}" triggered manually`);
    addActivityLog(`Workflow "${targetWorkflow.name}" manual run initiated`, 'Workflow');
    
    setTimeout(() => {
      setN8NWorkflows(prev => prev.map(w => {
        if (w.id === id) {
          const success = Math.random() > 0.05; // 95% success rate
          const executionDuration = Math.floor(200 + Math.random() * 800) + 'ms';
          
          if (success) {
            triggerNotification('Workflow', `Workflow "${w.name}" completed successfully (${executionDuration})`);
            addActivityLog(`Workflow "${w.name}" completed successfully`, 'Workflow');
            return {
              ...w,
              lastExecution: 'Just now',
              failedExecutions: w.failedExecutions,
              successPercentage: Math.min(100, parseFloat(((w.successPercentage * 9 + 100) / 10).toFixed(1)))
            };
          } else {
            triggerNotification('Workflow', `Workflow "${w.name}" failed execution: Endpoint timeout`);
            addActivityLog(`Workflow "${w.name}" execution failed`, 'Error', 'Failed');
            return {
              ...w,
              lastExecution: 'Failed just now',
              failedExecutions: w.failedExecutions + 1,
              successPercentage: Math.max(0, parseFloat(((w.successPercentage * 9 + 0) / 10).toFixed(1)))
            };
          }
        }
        return w;
      }));
    }, 1500);
  };

  // Reports Generation
  const generateReport = (reportType, format, onComplete) => {
    triggerNotification('System', `Report generation started: ${reportType} (${format})`);
    addActivityLog(`Report generation initiated: ${reportType} (${format})`, 'Admin');

    let progress = 0;
    const interval = setInterval(() => {
      progress += 25;
      if (progress >= 100) {
        clearInterval(interval);
        triggerNotification('System', `Report completed & exported: ${reportType}_export.${format.toLowerCase()}`);
        addActivityLog(`Report exported successfully: ${reportType}_export.${format.toLowerCase()}`, 'Admin');
        if (onComplete) onComplete();
      }
    }, 500);
  };

  // Notification Operations
  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    triggerNotification('System', 'All notifications marked as read');
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    addActivityLog('System notifications inbox cleared', 'Admin');
  };

  // Key operations
  const addApiKey = (name) => {
    const newKey = {
      id: Date.now(),
      name,
      key: `sk-live-••••••••••••${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      status: 'Active',
      created: new Date().toISOString().split('T')[0]
    };
    setSettings(prev => ({
      ...prev,
      apiKeys: [...prev.apiKeys, newKey]
    }));
    triggerNotification('Security', `New API key generated: "${name}"`);
    addActivityLog(`API key created: "${name}"`, 'Security');
  };

  const deleteApiKey = (id) => {
    const keyName = settings.apiKeys.find(k => k.id === id)?.name;
    setSettings(prev => ({
      ...prev,
      apiKeys: prev.apiKeys.filter(k => k.id !== id)
    }));
    triggerNotification('Security', `API key revoked: "${keyName}"`);
    addActivityLog(`API key deleted: "${keyName}"`, 'Security');
  };

  const toggleApiKeyStatus = (id) => {
    setSettings(prev => ({
      ...prev,
      apiKeys: prev.apiKeys.map(k => {
        if (k.id === id) {
          const nextStatus = k.status === 'Active' ? 'Inactive' : 'Active';
          triggerNotification('Security', `API key "${k.name}" set to ${nextStatus}`);
          addActivityLog(`API key "${k.name}" status set to ${nextStatus}`, 'Security');
          return { ...k, status: nextStatus };
        }
        return k;
      })
    }));
  };

  // Update AI settings
  const updateAiConfig = (configUpdates) => {
    setSettings(prev => ({
      ...prev,
      aiConfig: { ...prev.aiConfig, ...configUpdates }
    }));
    triggerNotification('System', `AI global configuration updated`);
    addActivityLog(`AI engine preferences modified`, 'Admin');
  };

  return (
    <DashboardContext.Provider value={{
      activeTab,
      setActiveTab,
      searchTerm,
      setSearchTerm,
      sidebarCollapsed,
      setSidebarCollapsed,
      mobileSidebarOpen,
      setMobileSidebarOpen,
      currentTime,
      systemHealth,
      setSystemHealth,
      settings,
      setSettings,
      users,
      addUser,
      editUser,
      suspendUser,
      deleteUser,
      notifications,
      markNotificationRead,
      markAllNotificationsRead,
      deleteNotification,
      clearAllNotifications,
      activityLogs,
      addActivityLog,
      aiMonitoring,
      n8nWorkflows,
      toggleWorkflow,
      triggerWorkflowExecution,
      stats,
      generateReport,
      addApiKey,
      deleteApiKey,
      toggleApiKeyStatus,
      updateAiConfig
    }}>
      {children}
    </DashboardContext.Provider>
  );
};
