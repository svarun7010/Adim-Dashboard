import React, { useState, useEffect } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Activity, 
  Server, 
  Database, 
  Cpu, 
  GitBranch, 
  Zap, 
  CheckCircle,
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';

const SystemHealth = () => {
  const { systemHealth } = useDashboard();
  
  // Real-time resource metrics fluctuation
  const [liveCpu, setLiveCpu] = useState(systemHealth.cpuUsage);
  const [liveRam, setLiveRam] = useState(systemHealth.memoryUsage);
  
  useEffect(() => {
    const timer = setInterval(() => {
      // Fluctuates CPU between -5% and +5%
      setLiveCpu(prev => {
        const diff = Math.floor(Math.random() * 9) - 4; // -4 to +4
        return Math.max(10, Math.min(95, prev + diff));
      });
      // Fluctuates RAM between -2% and +2%
      setLiveRam(prev => {
        const diff = Math.floor(Math.random() * 5) - 2; // -2 to +2
        return Math.max(10, Math.min(95, prev + diff));
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [systemHealth]);

  const services = [
    { name: 'Backend API', status: systemHealth.apiStatus, type: 'FastAPI / Node', icon: Server, color: 'text-brand-cyan border-brand-cyan/20 bg-brand-cyan/10' },
    { name: 'MongoDB Database', status: systemHealth.dbStatus, type: 'Replica Set', icon: Database, color: 'text-brand-emerald border-brand-emerald/20 bg-brand-emerald/10' },
    { name: 'AI Model Endpoint', status: systemHealth.aiStatus, type: 'Claude / OpenAI Gateway', icon: Cpu, color: 'text-brand-indigo border-brand-indigo/20 bg-brand-indigo/10' },
    { name: 'n8n Workflow Hub', status: systemHealth.n8nStatus, type: 'Self-hosted v1.5', icon: GitBranch, color: 'text-brand-purple border-brand-purple/20 bg-brand-purple/10' },
  ];

  const resourceGauges = [
    { label: 'CPU Workload', value: liveCpu, color: 'from-brand-cyan to-brand-indigo', description: 'Intel Xeon 8 Core cluster processing' },
    { label: 'RAM Allocations', value: liveRam, color: 'from-brand-indigo to-brand-purple', description: '64 GB AWS Node-2 server allocation' },
    { label: 'Disk Cache Capacity', value: systemHealth.diskUsage, color: 'from-brand-purple to-brand-rose', description: 'High speed SSD storage arrays' }
  ];

  return (
    <div className="space-y-8 select-none">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white m-0">Infrastructure Health</h2>
          <p className="text-zinc-500 text-sm mt-1">Surveillance interface for cluster health, memory bounds, and database nodes.</p>
        </div>
        <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-900 px-3 py-1.5 rounded-xl text-zinc-400 font-bold text-xs">
          <Clock size={14} className="text-brand-cyan" />
          <span>Uptime: 142 days</span>
        </div>
      </div>

      {/* Services status grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((serv, idx) => {
          const Icon = serv.icon;
          return (
            <motion.div
              key={serv.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="glass-panel p-5 border-zinc-800/80 hover:border-zinc-700 flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl border ${serv.color} shrink-0`}>
                  <Icon size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-brand-cyan transition">{serv.name}</h4>
                  <p className="text-[10px] text-zinc-500 mt-0.5">{serv.type}</p>
                </div>
              </div>

              {/* Status Glowing badge */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-zinc-300 font-mono">{serv.status}</span>
                <span className="w-2 h-2 rounded-full bg-brand-emerald shadow-[0_0_8px_rgba(16,185,129,0.7)] animate-pulse" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main split grid: Resource gauges */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Resource Gauges */}
        <div className="xl:col-span-2 glass-panel p-6 border-zinc-800/80 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider text-zinc-400">Node Resource Monitors</h3>
            <span className="text-[10px] font-mono text-zinc-500 font-bold">STREAMING ACTIVE</span>
          </div>

          <div className="space-y-6">
            {resourceGauges.map(gauge => (
              <div key={gauge.label} className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <div>
                    <span className="text-white text-sm">{gauge.label}</span>
                    <p className="text-[10px] text-zinc-500 font-medium mt-0.5">{gauge.description}</p>
                  </div>
                  <span className="text-white font-mono font-bold text-sm bg-zinc-900 border border-zinc-850 px-2 py-0.5 rounded">{gauge.value}%</span>
                </div>
                
                {/* Visual Bar Meter */}
                <div className="h-2.5 bg-zinc-950 border border-zinc-900 rounded-full overflow-hidden p-0.5">
                  <motion.div 
                    className={`h-full rounded-full bg-gradient-to-r ${gauge.color}`} 
                    animate={{ width: `${gauge.value}%` }}
                    transition={{ type: 'spring', stiffness: 80, damping: 15 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Server Hardware specs */}
        <div className="glass-panel p-5 border-zinc-800/80 h-fit">
          <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider text-zinc-400">Server Specifications</h3>
          
          <div className="space-y-4 text-xs font-medium">
            <div className="flex justify-between py-2 border-b border-zinc-900">
              <span className="text-zinc-500">Instance Provider</span>
              <span className="text-zinc-200 font-bold">AWS cloud (ap-south-1)</span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-zinc-900">
              <span className="text-zinc-500">Node Cluster OS</span>
              <span className="text-zinc-200 font-bold">Ubuntu Linux 24.04 LTS</span>
            </div>

            <div className="flex justify-between py-2 border-b border-zinc-900">
              <span className="text-zinc-500">Internal Server IP</span>
              <span className="text-zinc-200 font-mono font-bold">10.0.84.142</span>
            </div>

            <div className="flex justify-between py-2 border-b border-zinc-900">
              <span className="text-zinc-500">Database Engine</span>
              <span className="text-zinc-200 font-bold">MongoDB Atlas v7.0</span>
            </div>

            <div className="flex justify-between py-2 border-b border-zinc-900">
              <span className="text-zinc-500">Load Balancer</span>
              <span className="text-zinc-200 font-bold">NGINX / Cloudflare Gateway</span>
            </div>

            <div className="flex justify-between py-2">
              <span className="text-zinc-500">API Latency Target</span>
              <span className="text-brand-emerald font-bold">{"< 120ms"}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SystemHealth;
