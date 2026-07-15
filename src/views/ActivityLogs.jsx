import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  History, 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle,
  Calendar,
  AlertTriangle,
  User,
  Zap,
  Cpu,
  Settings
} from 'lucide-react';

const ActivityLogs = () => {
  const { activityLogs, searchTerm } = useDashboard();
  const [logFilter, setLogFilter] = useState('All');
  const [localSearch, setLocalSearch] = useState('');

  const filterCategories = ['All', 'User', 'AI', 'Workflow', 'Admin', 'Error'];

  const filteredLogs = activityLogs.filter(log => {
    const matchesFilter = logFilter === 'All' || log.category === logFilter;
    const matchesSearch = log.event.toLowerCase().includes(localSearch.toLowerCase()) || 
                          log.time.includes(localSearch) || 
                          log.status.toLowerCase().includes(localSearch.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getLogCategoryStyles = (category) => {
    switch (category) {
      case 'User':
        return 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20';
      case 'Workflow':
        return 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20';
      case 'AI':
        return 'text-brand-indigo bg-brand-indigo/10 border-brand-indigo/20';
      case 'Error':
        return 'text-brand-rose bg-brand-rose/10 border-brand-rose/20';
      case 'Admin':
        return 'text-brand-purple bg-brand-purple/10 border-brand-purple/20';
      default:
        return 'text-zinc-400 bg-zinc-900 border-zinc-800';
    }
  };

  return (
    <div className="space-y-8 select-none">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white m-0">Audit Logs</h2>
          <p className="text-zinc-500 text-sm mt-1">Surveillance trail recording platform configurations and workflow results.</p>
        </div>
        
        {/* Export/Actions */}
        <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-xl text-zinc-400 font-bold text-xs">
          <Calendar size={14} className="text-brand-cyan" />
          <span>July 15, 2026</span>
        </div>
      </div>

      {/* Toolbar filters and Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-1.5 bg-zinc-900/60 border border-zinc-900 p-1 rounded-xl w-full md:w-auto">
          {filterCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setLogFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition duration-200 ${
                logFilter === cat
                  ? 'bg-zinc-800 text-brand-cyan border border-zinc-700 shadow-md'
                  : 'text-zinc-500 hover:text-zinc-200'
              }`}
            >
              {cat} logs
            </button>
          ))}
        </div>

        {/* Local Search input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
          <input
            type="text"
            placeholder="Search audit trail..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full bg-zinc-900/40 border border-zinc-800/80 focus:border-zinc-700 pl-10 pr-4 py-2 rounded-xl text-sm outline-none transition"
          />
        </div>
      </div>

      {/* Timeline Section */}
      <div className="glass-panel p-6 border-zinc-800/80">
        {filteredLogs.length === 0 ? (
          <div className="py-12 text-center text-zinc-500 font-semibold text-sm">
            No audit records matching search filter.
          </div>
        ) : (
          <div className="relative space-y-6 pl-6 border-l border-zinc-900">
            {/* Horizontal connection lines indicator */}
            {filteredLogs.map((log) => {
              const isSuccess = log.status === 'Success';
              return (
                <div key={log.id} className="relative flex flex-col md:flex-row md:items-center gap-2.5 md:gap-6 group">
                  {/* Glowing Node Dot on Timeline */}
                  <span className={`absolute -left-8.5 top-1.5 w-4 h-4 rounded-full border bg-zinc-950 flex items-center justify-center transition duration-200 ${
                    isSuccess 
                      ? 'border-brand-emerald text-brand-emerald shadow-[0_0_8px_rgba(16,185,129,0.3)] group-hover:shadow-[0_0_12px_rgba(16,185,129,0.6)]' 
                      : 'border-brand-rose text-brand-rose shadow-[0_0_8px_rgba(244,63,94,0.3)] group-hover:shadow-[0_0_12px_rgba(244,63,94,0.6)]'
                  }`}>
                    {isSuccess ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                  </span>

                  {/* Time Badge */}
                  <div className="text-xs font-mono font-bold text-zinc-500 md:w-16 shrink-0 pt-0.5">
                    {log.time}
                  </div>

                  {/* Event Text */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-zinc-200 leading-snug break-words">
                      {log.event}
                    </p>
                  </div>

                  {/* Category & Status Badges */}
                  <div className="flex items-center gap-2 shrink-0 pt-1 md:pt-0">
                    <span className={`px-2.5 py-0.5 rounded-lg border text-[10px] uppercase font-bold tracking-wide ${getLogCategoryStyles(log.category)}`}>
                      {log.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded border text-[9px] uppercase font-bold tracking-wider ${
                      isSuccess 
                        ? 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20' 
                        : 'text-brand-rose bg-brand-rose/10 border-brand-rose/20'
                    }`}>
                      {log.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityLogs;
