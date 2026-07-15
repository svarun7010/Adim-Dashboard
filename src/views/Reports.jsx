import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  FileText, 
  Users, 
  Bot, 
  Workflow, 
  DollarSign, 
  History, 
  Download, 
  Calendar, 
  FileSpreadsheet, 
  CheckCircle2, 
  Clock, 
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Reports = () => {
  const { generateReport } = useDashboard();
  
  const [selectedReport, setSelectedReport] = useState('User');
  const [exportFormat, setExportFormat] = useState('PDF');
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const [exportHistory, setExportHistory] = useState([
    { id: 1, name: 'user_analytics_july.xlsx', type: 'User Report', format: 'Excel', size: '2.4 MB', date: '2026-07-14 15:30', status: 'Available' },
    { id: 2, name: 'ai_performance_july_14.pdf', type: 'AI Report', format: 'PDF', size: '840 KB', date: '2026-07-14 09:12', status: 'Available' },
    { id: 3, name: 'workflow_efficiency_q2.csv', type: 'Workflow Report', format: 'CSV', size: '1.2 MB', date: '2026-07-10 11:45', status: 'Archived' }
  ]);

  const reportTypes = [
    { key: 'User', label: 'User Directory Report', description: 'Lists active credentials, session volumes, and profile details.', icon: Users, color: 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20' },
    { key: 'AI', label: 'AI Performance Report', description: 'Surveys completion durations, model workloads, and failure logs.', icon: Bot, color: 'text-brand-indigo bg-brand-indigo/10 border-brand-indigo/20' },
    { key: 'Workflow', label: 'Workflow Logs Audit', description: 'Validates n8n execution status, durations, and triggers.', icon: Workflow, color: 'text-brand-amber bg-brand-amber/10 border-brand-amber/20' },
    { key: 'Revenue', label: 'Revenue & Invoicing Trend', description: 'Aggregates subscription volume, growth rates, and invoices.', icon: DollarSign, color: 'text-brand-rose bg-brand-rose/10 border-brand-rose/20' },
    { key: 'Activity', label: 'System Activity Trail', description: 'Records full administrator events and logs in JSON layout.', icon: History, color: 'text-brand-purple bg-brand-purple/10 border-brand-purple/20' }
  ];

  const handleGenerate = () => {
    if (generating) return;
    setGenerating(true);
    setCompleted(false);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setGenerating(false);
          setCompleted(true);
          
          // Trigger global state action to make it reactive
          generateReport(selectedReport, exportFormat);

          // Add to export history
          const ext = exportFormat.toLowerCase() === 'excel' ? 'xlsx' : exportFormat.toLowerCase();
          const newHistory = {
            id: Date.now(),
            name: `${selectedReport.toLowerCase()}_report_generated.${ext}`,
            type: `${selectedReport} Report`,
            format: exportFormat,
            size: `${(Math.random() * 3 + 0.5).toFixed(1)} MB`,
            date: new Date().toISOString().replace('T', ' ').substring(0, 16),
            status: 'Available'
          };
          setExportHistory(prevHistory => [newHistory, ...prevHistory]);

          return 100;
        }
        return prev + 20;
      });
    }, 300);
  };

  return (
    <div className="space-y-8 select-none">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white m-0">Document Center</h2>
        <p className="text-zinc-500 text-sm mt-1">Compile ledger audits, usage records, and export them into developer-ready layouts.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Report Configuration */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Step 1: Select Type */}
          <div className="glass-panel p-6 border-zinc-800/80">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider text-zinc-400">1. Select Report Category</h3>
            
            <div className="space-y-3">
              {reportTypes.map(type => {
                const isSelected = selectedReport === type.key;
                const Icon = type.icon;
                return (
                  <div
                    key={type.key}
                    onClick={() => !generating && setSelectedReport(type.key)}
                    className={`p-3.5 rounded-xl border flex items-start gap-4 cursor-pointer transition ${
                      isSelected 
                        ? 'bg-zinc-900 border-brand-cyan/50 shadow-[0_0_15px_rgba(6,182,212,0.1)]' 
                        : 'bg-zinc-950/40 border-zinc-900 hover:border-zinc-800'
                    }`}
                  >
                    <div className={`p-2 rounded-xl border ${type.color} shrink-0`}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{type.label}</h4>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{type.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Format Selector & Execute */}
          <div className="glass-panel p-6 border-zinc-800/80">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider text-zinc-400">2. Configure Output Format</h3>
            
            <div className="flex flex-wrap gap-4 mb-8">
              {['PDF', 'Excel', 'CSV'].map(fmt => (
                <button
                  key={fmt}
                  onClick={() => !generating && setExportFormat(fmt)}
                  className={`flex-1 flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl border font-bold text-sm transition duration-200 ${
                    exportFormat === fmt
                      ? 'bg-zinc-900 text-white border-brand-indigo shadow-[0_0_15px_rgba(99,102,241,0.15)]'
                      : 'bg-zinc-950/40 border-zinc-900 text-zinc-400 hover:text-zinc-200 hover:border-zinc-800'
                  }`}
                >
                  <FileSpreadsheet size={16} className={exportFormat === fmt ? 'text-brand-indigo' : 'text-zinc-500'} />
                  <span>{fmt} format</span>
                </button>
              ))}
            </div>

            {/* Execute actions */}
            <div className="space-y-4">
              <button
                onClick={handleGenerate}
                disabled={generating}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 bg-gradient-to-r from-brand-indigo to-brand-cyan hover:from-brand-cyan hover:to-brand-indigo text-zinc-950 font-bold rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.3)] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {generating ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Compiling Report ({progress}%)</span>
                  </>
                ) : (
                  <>
                    <Download size={18} />
                    <span>Generate & Export Document</span>
                  </>
                )}
              </button>

              {/* Progress and status indicators */}
              <AnimatePresence>
                {generating && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden space-y-2 pt-2"
                  >
                    <div className="h-1.5 bg-zinc-900 border border-zinc-800/80 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-brand-indigo to-brand-cyan"
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.2 }}
                      />
                    </div>
                  </motion.div>
                )}

                {completed && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-3 bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald font-bold rounded-xl text-xs flex items-center gap-2.5"
                  >
                    <CheckCircle2 size={16} />
                    <span>Report compiled and saved to downloads folder successfully.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

        {/* Right 1 Col: Export History */}
        <div className="glass-panel p-5 border-zinc-800/80 h-fit">
          <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider text-zinc-400">Export History</h3>
          
          <div className="space-y-4">
            {exportHistory.map(hist => (
              <div 
                key={hist.id} 
                className="p-3 bg-zinc-950/60 border border-zinc-900 hover:border-zinc-800 transition rounded-xl flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-zinc-200 truncate">{hist.name}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[9px] font-bold text-zinc-500">
                    <span className="px-1.5 py-0.2 bg-zinc-900 border border-zinc-850 rounded text-zinc-400 uppercase">{hist.format}</span>
                    <span>{hist.size}</span>
                    <span>•</span>
                    <span className="font-mono">{hist.date}</span>
                  </div>
                </div>
                <div className="shrink-0">
                  <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded border uppercase tracking-wider ${
                    hist.status === 'Available' 
                      ? 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20' 
                      : 'text-zinc-500 bg-zinc-900 border-zinc-850'
                  }`}>
                    {hist.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Reports;
