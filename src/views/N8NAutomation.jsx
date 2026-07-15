import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Zap, 
  Workflow, 
  Play, 
  ToggleLeft, 
  ToggleRight, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Calendar, 
  ChevronRight,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { motion } from 'framer-motion';

const N8NAutomation = () => {
  const { 
    n8nWorkflows, 
    toggleWorkflow, 
    triggerWorkflowExecution,
    searchTerm 
  } = useDashboard();

  // Filter workflows by search
  const filteredWorkflows = n8nWorkflows.filter(wf => 
    wf.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const runningCount = n8nWorkflows.filter(w => w.status === 'Running').length;
  const stoppedCount = n8nWorkflows.filter(w => w.status === 'Stopped').length;
  const overallSuccessRate = (n8nWorkflows.reduce((acc, curr) => acc + curr.successPercentage, 0) / n8nWorkflows.length).toFixed(1);
  const totalFailed = n8nWorkflows.reduce((acc, curr) => acc + curr.failedExecutions, 0);

  // Mock execution logs
  const executionLogs = [
    { id: '10928a', name: 'Stripe Billing Sync', trigger: 'Webhook', time: '10:28', duration: '480ms', status: 'Success' },
    { id: '10928b', name: 'AI Advice Audit Log Sync', trigger: 'Interval Event', time: '10:27', duration: '310ms', status: 'Success' },
    { id: '10928c', name: 'Failed Workflow Auto-Retry', trigger: 'Failed Trigger Hook', time: '10:15', duration: '820ms', status: 'Failed', error: 'Database connection reset' },
    { id: '10928d', name: 'User Portfolio Calculator', trigger: 'Manual Run', time: '10:05', duration: '1.1s', status: 'Success' },
    { id: '10928e', name: 'Stripe Invoicing Sync', trigger: 'Webhook', time: '09:55', duration: '430ms', status: 'Success' }
  ];

  return (
    <div className="space-y-8 select-none">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white m-0">n8n Automation Control</h2>
          <p className="text-zinc-500 text-sm mt-1">Deploy, monitor execution stats, and manually trigger background worker workflows.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan font-bold rounded-xl text-xs">
          <Zap size={14} className="animate-bounce" />
          <span>n8n Engine: Healthy</span>
        </div>
      </div>

      {/* Workflow Health Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Active Workflows */}
        <div className="glass-panel p-5 border-zinc-800/80 hover:border-brand-cyan/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Running Workflows</span>
            <div className="p-1.5 rounded-lg bg-zinc-900 border border-brand-cyan/20 text-brand-cyan">
              <Workflow size={16} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mt-4">{runningCount} Active</h3>
          <p className="text-[10px] text-zinc-500 font-semibold mt-1">{stoppedCount} suspended workflows</p>
        </div>

        {/* Failed Workflows */}
        <div className="glass-panel p-5 border-zinc-800/80 hover:border-brand-rose/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Total Failed Runs</span>
            <div className="p-1.5 rounded-lg bg-zinc-900 border border-brand-rose/20 text-brand-rose">
              <AlertTriangle size={16} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mt-4">{totalFailed}</h3>
          <p className="text-[10px] text-brand-rose font-semibold mt-1">Requires manual review</p>
        </div>

        {/* Overall Success Rate */}
        <div className="glass-panel p-5 border-zinc-800/80 hover:border-brand-emerald/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Avg Success Rate</span>
            <div className="p-1.5 rounded-lg bg-zinc-900 border border-brand-emerald/20 text-brand-emerald">
              <TrendingUp size={16} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mt-4">{overallSuccessRate}%</h3>
          <p className="text-[10px] text-brand-emerald font-semibold mt-1">Optimal execution yield</p>
        </div>

        {/* Average Execution Duration */}
        <div className="glass-panel p-5 border-zinc-800/80 hover:border-brand-indigo/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Average Run Latency</span>
            <div className="p-1.5 rounded-lg bg-zinc-900 border border-brand-indigo/20 text-brand-indigo">
              <Clock size={16} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mt-4">680ms</h3>
          <p className="text-[10px] text-zinc-500 font-semibold mt-1">Fast database routing</p>
        </div>

      </div>

      {/* Workflows Status Cards Grid */}
      <div>
        <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4">Pipeline Registry</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkflows.length === 0 ? (
            <div className="col-span-full py-12 text-center text-zinc-500 font-semibold">
              No matching workflows found.
            </div>
          ) : (
            filteredWorkflows.map(wf => {
              const isRunning = wf.status === 'Running';
              return (
                <motion.div
                  key={wf.id}
                  className={`glass-panel p-5 border-zinc-800/80 flex flex-col justify-between hover:border-zinc-700 relative overflow-hidden group`}
                >
                  {/* Left Color Bar */}
                  <div className={`absolute left-0 top-0 bottom-0 w-[4px] ${isRunning ? 'bg-brand-cyan shadow-[0_0_10px_rgba(6,182,212,0.4)]' : 'bg-zinc-800'}`} />
                  
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-white group-hover:text-brand-cyan transition">{wf.name}</h4>
                        <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-850 text-[9px] text-zinc-400 font-semibold tracking-wide uppercase">
                          Last run: {wf.lastExecution}
                        </span>
                      </div>
                      
                      {/* Toggle status switch */}
                      <button
                        onClick={() => toggleWorkflow(wf.id)}
                        className="text-zinc-500 hover:text-white transition duration-200"
                        title={isRunning ? 'Stop Pipeline' : 'Resume Pipeline'}
                      >
                        {isRunning ? (
                          <ToggleRight size={32} className="text-brand-cyan" />
                        ) : (
                          <ToggleLeft size={32} className="text-zinc-600" />
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="bg-zinc-950/40 p-2.5 rounded-lg border border-zinc-900/60">
                        <span className="text-[9px] font-semibold text-zinc-500 uppercase tracking-wider">Success Rate</span>
                        <p className="text-xs font-bold text-zinc-200 mt-0.5">{wf.successPercentage}%</p>
                      </div>
                      
                      <div className="bg-zinc-950/40 p-2.5 rounded-lg border border-zinc-900/60">
                        <span className="text-[9px] font-semibold text-zinc-500 uppercase tracking-wider">Run Latency</span>
                        <p className="text-xs font-bold text-zinc-200 mt-0.5">{wf.avgDuration}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-zinc-900 pt-4 mt-5">
                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-zinc-500">
                      <Calendar size={12} />
                      <span>{wf.nextScheduledRun}</span>
                    </div>

                    <button
                      onClick={() => triggerWorkflowExecution(wf.id)}
                      disabled={!isRunning}
                      className={`flex items-center gap-1.5 px-3 py-1.2 rounded-lg border text-[10px] font-bold transition duration-300 ${
                        isRunning 
                          ? 'bg-zinc-900 hover:bg-brand-cyan hover:text-zinc-950 border-brand-cyan/20 hover:border-brand-cyan text-brand-cyan shadow-sm hover:shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                          : 'bg-zinc-900/50 border-zinc-900 text-zinc-600 cursor-not-allowed'
                      }`}
                    >
                      <Play size={10} />
                      <span>Execute</span>
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      {/* Execution logs */}
      <div className="glass-panel border-zinc-800/80 overflow-hidden shadow-xl">
        <div className="p-4 border-b border-zinc-900 bg-zinc-900/10">
          <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Recent Executions Logs</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-900 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider bg-zinc-900/20">
                <th className="px-6 py-3.5">Execution ID</th>
                <th className="px-6 py-3.5">Workflow Name</th>
                <th className="px-6 py-3.5">Trigger Source</th>
                <th className="px-6 py-3.5">Run Time</th>
                <th className="px-6 py-3.5">Latency</th>
                <th className="px-6 py-3.5 text-right">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/60 font-medium">
              {executionLogs.map(log => (
                <tr key={log.id} className="hover:bg-zinc-900/10 transition">
                  <td className="px-6 py-3 whitespace-nowrap text-xs font-mono text-zinc-400">
                    #{log.id}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm font-semibold text-white">
                    {log.name}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-xs text-zinc-400">
                    {log.trigger}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-xs text-zinc-500 font-mono">
                    {log.time}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-xs text-zinc-500 font-mono">
                    {log.duration}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-right">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold border uppercase tracking-wider ${
                      log.status === 'Success' 
                        ? 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20' 
                        : 'text-brand-rose bg-brand-rose/10 border-brand-rose/20'
                    }`}>
                      {log.status === 'Success' ? <CheckCircle size={10} /> : <XCircle size={10} />}
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default N8NAutomation;
