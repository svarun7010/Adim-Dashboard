import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Bot, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Cpu, 
  Layers, 
  Activity, 
  Sparkles, 
  ArrowUpRight,
  RefreshCcw,
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';

const AIMonitoring = () => {
  const { aiMonitoring, searchTerm } = useDashboard();

  // Filter requests by search term
  const filteredRequests = aiMonitoring.recentRequests.filter(req => 
    req.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const providerApis = [
    { name: 'Anthropic Claude API', endpoint: 'claude-3-5-sonnet-v2', latency: '420ms', status: 'Online', color: 'text-brand-indigo bg-brand-indigo/10 border-brand-indigo/20' },
    { name: 'OpenAI GPT API', endpoint: 'gpt-4o-2024-11-20', latency: '380ms', status: 'Online', color: 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20' },
    { name: 'Mistral Large API', endpoint: 'mistral-large-2407', latency: '650ms', status: 'Online', color: 'text-brand-purple bg-brand-purple/10 border-brand-purple/20' },
    { name: 'Llama API (n8n Host)', endpoint: 'llama-3-1-70b-instruct', latency: '920ms', status: 'Online', color: 'text-brand-amber bg-brand-amber/10 border-brand-amber/20' }
  ];

  const modelShares = [
    { name: 'Claude 3.5 Sonnet', share: 55, color: 'bg-brand-indigo' },
    { name: 'GPT-4o', share: 25, color: 'bg-brand-cyan' },
    { name: 'Mistral Large', share: 12, color: 'bg-brand-purple' },
    { name: 'Llama 3.1 70B', share: 8, color: 'bg-brand-amber' }
  ];

  return (
    <div className="space-y-8 select-none">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white m-0">AI Service Controller</h2>
          <p className="text-zinc-500 text-sm mt-1">Audit language model operations, response distributions, and API performance.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald font-bold rounded-xl text-xs">
          <Zap size={14} className="animate-pulse" />
          <span>LLM Service: Optimal</span>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Total AI Requests */}
        <div className="glass-panel p-5 border-zinc-800/80 hover:border-brand-cyan/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Total AI Requests</span>
            <div className="p-1.5 rounded-lg bg-zinc-900 border border-brand-cyan/20 text-brand-cyan">
              <Bot size={16} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mt-4">{aiMonitoring.totalRequests.toLocaleString()}</h3>
          <p className="text-[10px] text-zinc-500 font-semibold mt-1">Cumulative platform queries</p>
        </div>

        {/* Successful Responses */}
        <div className="glass-panel p-5 border-zinc-800/80 hover:border-brand-emerald/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Successful Responses</span>
            <div className="p-1.5 rounded-lg bg-zinc-900 border border-brand-emerald/20 text-brand-emerald">
              <CheckCircle2 size={16} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mt-4">{aiMonitoring.successfulResponses.toLocaleString()}</h3>
          <p className="text-[10px] text-brand-emerald font-semibold mt-1">99.5% completion rate</p>
        </div>

        {/* Failed Responses */}
        <div className="glass-panel p-5 border-zinc-800/80 hover:border-brand-rose/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Failed Responses</span>
            <div className="p-1.5 rounded-lg bg-zinc-900 border border-brand-rose/20 text-brand-rose">
              <XCircle size={16} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mt-4">{aiMonitoring.failedResponses}</h3>
          <p className="text-[10px] text-brand-rose font-semibold mt-1">0.5% error threshhold</p>
        </div>

        {/* Average Latency */}
        <div className="glass-panel p-5 border-zinc-800/80 hover:border-brand-indigo/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Avg Latency</span>
            <div className="p-1.5 rounded-lg bg-zinc-900 border border-brand-indigo/20 text-brand-indigo">
              <Clock size={16} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mt-4">{aiMonitoring.avgResponseTime}</h3>
          <p className="text-[10px] text-zinc-500 font-semibold mt-1">End-to-end response time</p>
        </div>

      </div>

      {/* Middle Split Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Recent Requests Table */}
        <div className="xl:col-span-2 glass-panel border-zinc-800/80 overflow-hidden">
          <div className="p-5 border-b border-zinc-900 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider text-zinc-400">Live AI Queries Audit</h3>
            <span className="text-[10px] font-mono text-zinc-500 font-semibold">REFRESHING IN 5s</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-900 text-xs font-semibold text-zinc-500 uppercase tracking-wider bg-zinc-900/20">
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Finance Topic</th>
                  <th className="px-6 py-4">Model Used</th>
                  <th className="px-6 py-4">Latency</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              
              <tbody className="divide-y divide-zinc-900/60">
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-12 text-zinc-500 font-medium text-sm">
                      No matching records found.
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map(req => (
                    <tr key={req.id} className="hover:bg-zinc-900/20 transition">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-white">
                        {req.user}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-300 font-medium">
                        {req.topic}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-850 text-[10px] text-zinc-400 font-mono">
                          {req.model}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-xs font-mono text-zinc-500">
                        {req.duration}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${
                          req.status === 'Success' 
                            ? 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20' 
                            : 'text-brand-rose bg-brand-rose/10 border-brand-rose/20'
                        }`}>
                          {req.status === 'Success' ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                          {req.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Provider API & Model Shares */}
        <div className="space-y-6">
          
          {/* Provider API Latency Status */}
          <div className="glass-panel p-5 border-zinc-800/80">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider text-zinc-400">API Gateway Status</h3>
            
            <div className="space-y-3">
              {providerApis.map(api => (
                <div key={api.name} className="flex items-center justify-between p-2.5 bg-zinc-950/60 border border-zinc-900 rounded-xl hover:border-zinc-800 transition">
                  <div>
                    <p className="text-xs font-semibold text-zinc-200">{api.name}</p>
                    <p className="text-[10px] text-zinc-500 font-mono mt-0.5">{api.endpoint}</p>
                  </div>
                  <div className="flex items-center gap-2 text-right">
                    <span className="text-[10px] font-mono text-zinc-500 font-semibold">{api.latency}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Model Workload Share */}
          <div className="glass-panel p-5 border-zinc-800/80">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider text-zinc-400">Model Traffic Share</h3>
            
            <div className="space-y-4">
              {modelShares.map(model => (
                <div key={model.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-zinc-400">{model.name}</span>
                    <span className="text-white">{model.share}%</span>
                  </div>
                  <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/50">
                    <div 
                      className={`h-full rounded-full ${model.color}`} 
                      style={{ width: `${model.share}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AIMonitoring;
