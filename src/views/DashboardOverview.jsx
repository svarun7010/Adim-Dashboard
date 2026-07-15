import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Users, 
  Bot, 
  Workflow, 
  DollarSign, 
  Sparkles, 
  TrendingUp, 
  UserPlus, 
  Download, 
  FileText, 
  RefreshCw, 
  Settings, 
  AlertOctagon, 
  Zap, 
  Clock,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { motion } from 'framer-motion';

// SVG Sparkline Component
const Sparkline = ({ data, color = '#6366f1' }) => {
  if (!data || data.length === 0) return null;
  const width = 100;
  const height = 30;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((val - min) / range) * (height - 6) - 3;
    return `${x},${y}`;
  }).join(' ');

  const fillPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg width="100" height="30" className="overflow-visible">
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.2} />
          <stop offset="100%" stopColor={color} stopOpacity={0.0} />
        </linearGradient>
      </defs>
      <polyline
        fill={`url(#grad-${color})`}
        stroke="none"
        points={fillPoints}
      />
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
};

const DashboardOverview = () => {
  const { 
    setActiveTab, 
    stats, 
    activityLogs, 
    notifications,
    n8nWorkflows,
    triggerWorkflowExecution,
    addUser
  } = useDashboard();

  // Handle Quick Actions
  const handleAddUserMock = () => {
    const name = prompt("Enter User Name:");
    if (!name) return;
    const email = prompt("Enter User Email:");
    if (!email) return;
    const role = prompt("Enter Role (Premium User/Free User/Advisor):", "Premium User");
    if (!role) return;
    addUser({ name, email, role });
  };

  const statCards = [
    { key: 'totalUsers', label: 'Total Users', icon: Users, color: '#06b6d4', textGradient: 'gradient-text-cyan-blue', comparison: 'vs last week' },
    { key: 'activeUsers', label: 'Active Users', icon: Users, color: '#10b981', textGradient: 'gradient-text-emerald-cyan', comparison: 'vs yesterday' },
    { key: 'aiRequestsToday', label: 'AI Requests Today', icon: Bot, color: '#6366f1', textGradient: 'text-brand-indigo', comparison: 'vs yesterday' },
    { key: 'adviceGenerated', label: 'Advice Generated', icon: Sparkles, color: '#8b5cf6', textGradient: 'gradient-text-purple-pink', comparison: 'vs yesterday' },
    { key: 'activeWorkflows', label: 'Active Workflows', icon: Workflow, color: '#f59e0b', textGradient: 'text-brand-amber', comparison: 'vs scheduled' },
    { key: 'revenue', label: 'Platform Revenue', icon: DollarSign, color: '#ec4899', textGradient: 'text-brand-rose', comparison: 'vs last month' }
  ];

  return (
    <div className="space-y-8 select-none">
      {/* Welcome Title */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white m-0">Fintech Controller</h2>
        <p className="text-zinc-500 text-sm mt-1">Real-time surveillance & automation cockpit for AI Financial Advisors.</p>
      </div>

      {/* Premium Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, idx) => {
          const statData = stats[card.key];
          const Icon = card.icon;
          const isPositive = statData.growth.startsWith('+');

          return (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="glass-panel p-5 relative overflow-hidden group border-zinc-800/80 hover:border-zinc-700/80"
            >
              {/* Corner Ambient Glow */}
              <div 
                className="absolute -top-12 -right-12 w-24 h-24 rounded-full opacity-10 group-hover:opacity-20 blur-xl transition-all duration-300"
                style={{ backgroundColor: card.color }}
              />

              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">{card.label}</span>
                <div 
                  className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-white transition duration-300"
                  style={{ borderColor: `${card.color}25` }}
                >
                  <Icon size={18} style={{ color: card.color }} />
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">{statData.value}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    <span 
                      className={`text-xs font-bold flex items-center ${isPositive ? 'text-brand-emerald' : 'text-brand-rose'}`}
                    >
                      {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {statData.growth}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-semibold">{card.comparison}</span>
                  </div>
                </div>

                <div className="shrink-0 pt-2">
                  <Sparkline data={statData.sparkline} color={card.color} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content Split Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left 2 Columns */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Finance Insights Grid */}
          <div className="glass-panel p-6 border-zinc-800/80">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider text-zinc-400">Finance Insights</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              <div className="bg-zinc-950/50 border border-zinc-900 rounded-xl p-3.5 hover:border-zinc-800 transition">
                <p className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Most Asked Topic</p>
                <h4 className="text-sm font-bold text-white mt-1.5 flex items-center gap-1.5">
                  <TrendingUp size={14} className="text-brand-cyan" />
                  Investment
                </h4>
              </div>

              <div className="bg-zinc-950/50 border border-zinc-900 rounded-xl p-3.5 hover:border-zinc-800 transition">
                <p className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Top Category</p>
                <h4 className="text-sm font-bold text-white mt-1.5 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-brand-purple" />
                  Mutual Funds
                </h4>
              </div>

              <div className="bg-zinc-950/50 border border-zinc-900 rounded-xl p-3.5 hover:border-zinc-800 transition text-brand-rose">
                <p className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Risk Alerts</p>
                <h4 className="text-sm font-bold mt-1.5 flex items-center gap-1.5">
                  <AlertOctagon size={14} className="text-brand-rose" />
                  3 Alarms
                </h4>
              </div>

              <div className="bg-zinc-950/50 border border-zinc-900 rounded-xl p-3.5 hover:border-zinc-800 transition">
                <p className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Avg Latency</p>
                <h4 className="text-sm font-bold text-white mt-1.5 flex items-center gap-1.5">
                  <Clock size={14} className="text-brand-indigo" />
                  1.2 sec
                </h4>
              </div>

            </div>
          </div>

          {/* Quick Actions Grid */}
          <div className="glass-panel p-6 border-zinc-800/80">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider text-zinc-400">Quick Actions</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              
              <button 
                onClick={handleAddUserMock}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-zinc-900 hover:border-brand-cyan/40 bg-zinc-950/60 hover:bg-zinc-900/60 transition duration-300 group text-center"
              >
                <UserPlus size={18} className="text-brand-cyan group-hover:scale-110 transition" />
                <span className="text-xs font-semibold text-zinc-400 group-hover:text-zinc-200">Add User</span>
              </button>

              <button 
                onClick={() => setActiveTab('Reports')}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-zinc-900 hover:border-brand-indigo/40 bg-zinc-950/60 hover:bg-zinc-900/60 transition duration-300 group text-center"
              >
                <Download size={18} className="text-brand-indigo group-hover:scale-110 transition" />
                <span className="text-xs font-semibold text-zinc-400 group-hover:text-zinc-200">Export Report</span>
              </button>

              <button 
                onClick={() => setActiveTab('Activity Logs')}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-zinc-900 hover:border-brand-emerald/40 bg-zinc-950/60 hover:bg-zinc-900/60 transition duration-300 group text-center"
              >
                <FileText size={18} className="text-brand-emerald group-hover:scale-110 transition" />
                <span className="text-xs font-semibold text-zinc-400 group-hover:text-zinc-200">View Logs</span>
              </button>

              <button 
                onClick={() => {
                  const activeWf = n8nWorkflows.find(w => w.status === 'Running');
                  if (activeWf) {
                    triggerWorkflowExecution(activeWf.id);
                  } else {
                    setActiveTab('n8n Automation');
                  }
                }}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-zinc-900 hover:border-brand-amber/40 bg-zinc-950/60 hover:bg-zinc-900/60 transition duration-300 group text-center"
              >
                <RefreshCw size={18} className="text-brand-amber group-hover:scale-110 transition" />
                <span className="text-xs font-semibold text-zinc-400 group-hover:text-zinc-200">Run Workflow</span>
              </button>

              <button 
                onClick={() => setActiveTab('Settings')}
                className="col-span-2 sm:col-span-1 flex flex-col items-center gap-2 p-4 rounded-xl border border-zinc-900 hover:border-brand-purple/40 bg-zinc-950/60 hover:bg-zinc-900/60 transition duration-300 group text-center"
              >
                <Settings size={18} className="text-brand-purple group-hover:scale-110 transition" />
                <span className="text-xs font-semibold text-zinc-400 group-hover:text-zinc-200">Settings</span>
              </button>

            </div>
          </div>

        </div>

        {/* Right Columns: Recent Activities & Live Logs */}
        <div className="space-y-6">
          
          {/* Recent Activity Timeline */}
          <div className="glass-panel p-6 border-zinc-800/80 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider text-zinc-400">Recent Activities</h3>
              
              <div className="space-y-4">
                {activityLogs.slice(0, 3).map((log, idx) => (
                  <div key={log.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${log.status === 'Success' ? 'bg-brand-emerald shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-brand-rose shadow-[0_0_8px_rgba(244,63,94,0.5)]'}`} />
                      {idx !== 2 && <div className="w-[1px] bg-zinc-800 flex-1 min-h-[30px] my-1" />}
                    </div>
                    
                    <div className="flex-1 min-w-0 pb-1">
                      <p className="text-xs text-zinc-200 font-medium truncate">{log.event}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-zinc-500 font-mono">{log.time}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded border ${log.status === 'Success' ? 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20' : 'text-brand-rose bg-brand-rose/10 border-brand-rose/20'}`}>{log.status}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-900 pt-4 mt-4">
              <button 
                onClick={() => setActiveTab('Activity Logs')}
                className="w-full text-center text-xs text-brand-cyan hover:text-white font-semibold transition"
              >
                Inspect Audit Trail
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default DashboardOverview;
