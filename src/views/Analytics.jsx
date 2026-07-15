import React, { useState } from 'react';
import { 
  AreaChart, Area, 
  BarChart, Bar, 
  LineChart, Line, 
  PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { TrendingUp, Users, Bot, Zap, DollarSign, PieChart as PieIcon, MapPin, Tablet } from 'lucide-react';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30d');

  // Chart Custom Styling
  const customGrid = <CartesianGrid stroke="#1c1c1f" strokeDasharray="3 3" vertical={false} />;
  const customTooltip = (
    <Tooltip
      contentStyle={{ 
        backgroundColor: 'rgba(9, 9, 11, 0.85)', 
        borderColor: 'rgba(63, 63, 70, 0.4)', 
        borderRadius: '12px',
        backdropFilter: 'blur(12px)',
        fontSize: '12px',
        color: '#f4f4f5',
        fontWeight: 'bold'
      }}
      itemStyle={{ color: '#06b6d4' }}
      labelStyle={{ color: '#a1a1aa', marginBottom: '4px' }}
    />
  );

  // Mock data definitions based on selected time range
  const datasets = {
    '7d': {
      userGrowth: [
        { name: 'Mon', Users: 1200 },
        { name: 'Tue', Users: 1210 },
        { name: 'Wed', Users: 1220 },
        { name: 'Thu', Users: 1230 },
        { name: 'Fri', Users: 1240 },
        { name: 'Sat', Users: 1250 },
        { name: 'Sun', Users: 1254 }
      ],
      aiRequests: [
        { name: 'Mon', Requests: 610 },
        { name: 'Tue', Requests: 590 },
        { name: 'Wed', Requests: 680 },
        { name: 'Thu', Requests: 710 },
        { name: 'Fri', Requests: 750 },
        { name: 'Sat', Requests: 640 },
        { name: 'Sun', Requests: 841 }
      ],
      activity: [
        { name: 'Mon', API: 1800, Webhook: 2400 },
        { name: 'Tue', API: 2100, Webhook: 2600 },
        { name: 'Wed', API: 1900, Webhook: 2800 },
        { name: 'Thu', API: 2300, Webhook: 3100 },
        { name: 'Fri', API: 2500, Webhook: 2900 },
        { name: 'Sat', API: 2200, Webhook: 2700 },
        { name: 'Sun', API: 2700, Webhook: 3200 }
      ],
      revenue: [
        { name: 'Mon', Revenue: 5000 },
        { name: 'Tue', Revenue: 6200 },
        { name: 'Wed', Revenue: 5800 },
        { name: 'Thu', Revenue: 7100 },
        { name: 'Fri', Revenue: 8300 },
        { name: 'Sat', Revenue: 7500 },
        { name: 'Sun', Revenue: 8350 }
      ]
    },
    '30d': {
      userGrowth: [
        { name: 'Wk 1', Users: 1100 },
        { name: 'Wk 2', Users: 1150 },
        { name: 'Wk 3', Users: 1210 },
        { name: 'Wk 4', Users: 1254 }
      ],
      aiRequests: [
        { name: 'Wk 1', Requests: 3900 },
        { name: 'Wk 2', Requests: 4100 },
        { name: 'Wk 3', Requests: 4300 },
        { name: 'Wk 4', Requests: 4821 }
      ],
      activity: [
        { name: 'Wk 1', API: 8500, Webhook: 11200 },
        { name: 'Wk 2', API: 9200, Webhook: 12100 },
        { name: 'Wk 3', API: 10400, Webhook: 13500 },
        { name: 'Wk 4', API: 11500, Webhook: 14820 }
      ],
      revenue: [
        { name: 'Wk 1', Revenue: 35000 },
        { name: 'Wk 2', Revenue: 38000 },
        { name: 'Wk 3', Revenue: 43000 },
        { name: 'Wk 4', Revenue: 48250 }
      ]
    },
    '12m': {
      userGrowth: [
        { name: 'Jan', Users: 450 },
        { name: 'Feb', Users: 580 },
        { name: 'Mar', Users: 720 },
        { name: 'Apr', Users: 890 },
        { name: 'May', Users: 1050 },
        { name: 'Jun', Users: 1180 },
        { name: 'Jul', Users: 1254 }
      ],
      aiRequests: [
        { name: 'Jan', Requests: 12000 },
        { name: 'Feb', Requests: 15400 },
        { name: 'Mar', Requests: 19800 },
        { name: 'Apr', Requests: 24500 },
        { name: 'May', Requests: 31000 },
        { name: 'Jun', Requests: 42000 },
        { name: 'Jul', Requests: 48210 }
      ],
      activity: [
        { name: 'Jan', API: 35000, Webhook: 48000 },
        { name: 'Feb', API: 42000, Webhook: 54000 },
        { name: 'Mar', API: 51000, Webhook: 68000 },
        { name: 'Apr', API: 68000, Webhook: 82000 },
        { name: 'May', API: 85000, Webhook: 110000 },
        { name: 'Jun', API: 112000, Webhook: 138000 },
        { name: 'Jul', API: 128000, Webhook: 156000 }
      ],
      revenue: [
        { name: 'Jan', Revenue: 18000 },
        { name: 'Feb', Revenue: 22000 },
        { name: 'Mar', Revenue: 28000 },
        { name: 'Apr', Revenue: 34000 },
        { name: 'May', Revenue: 40000 },
        { name: 'Jun', Revenue: 44000 },
        { name: 'Jul', Revenue: 48250 }
      ]
    }
  };

  const currentData = datasets[timeRange];

  // Static Data for Pies / Categories
  const financeTopicsData = [
    { name: 'Retirement Plans', value: 850 },
    { name: 'Crypto & Assets', value: 680 },
    { name: 'Mutual Funds', value: 1200 },
    { name: 'Taxes & Offsets', value: 920 },
    { name: 'Debt & Loans', value: 430 }
  ];

  const deviceUsageData = [
    { name: 'Desktop', value: 65 },
    { name: 'Mobile', value: 30 },
    { name: 'Tablet', value: 5 }
  ];
  
  const deviceColors = ['#6366f1', '#06b6d4', '#8b5cf6'];

  const locationData = [
    { name: 'Mumbai', Count: 420 },
    { name: 'Bengaluru', Count: 310 },
    { name: 'Delhi NCR', Count: 280 },
    { name: 'Pune', Count: 140 },
    { name: 'Hyderabad', Count: 104 }
  ];

  const workflowSuccessData = [
    { name: 'Day 1', SuccessRate: 98.2 },
    { name: 'Day 2', SuccessRate: 99.1 },
    { name: 'Day 3', SuccessRate: 97.4 },
    { name: 'Day 4', SuccessRate: 100.0 },
    { name: 'Day 5', SuccessRate: 99.8 },
    { name: 'Day 6', SuccessRate: 96.5 },
    { name: 'Day 7', SuccessRate: 99.8 }
  ];

  return (
    <div className="space-y-8 select-none">
      {/* Header and filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white m-0">Performance Analytics</h2>
          <p className="text-zinc-500 text-sm mt-1">Cross-examine platform transaction volume, active indices, and market trends.</p>
        </div>

        {/* Time filters */}
        <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl p-1 self-start sm:self-center">
          <button 
            onClick={() => setTimeRange('7d')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${timeRange === '7d' ? 'bg-zinc-800 text-brand-cyan border border-zinc-700 shadow-lg' : 'text-zinc-500 hover:text-zinc-200'}`}
          >
            7 Days
          </button>
          <button 
            onClick={() => setTimeRange('30d')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${timeRange === '30d' ? 'bg-zinc-800 text-brand-cyan border border-zinc-700 shadow-lg' : 'text-zinc-500 hover:text-zinc-200'}`}
          >
            30 Days
          </button>
          <button 
            onClick={() => setTimeRange('12m')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${timeRange === '12m' ? 'bg-zinc-800 text-brand-cyan border border-zinc-700 shadow-lg' : 'text-zinc-500 hover:text-zinc-200'}`}
          >
            12 Months
          </button>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* User Growth Area Chart */}
        <div className="glass-panel p-5 border-zinc-800/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-6">
            <Users size={16} className="text-brand-cyan" />
            <span>User Growth Trend</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentData.userGrowth}>
                <defs>
                  <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                {customGrid}
                <XAxis dataKey="name" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                {customTooltip}
                <Area type="monotone" dataKey="Users" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#userGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily AI Requests Bar Chart */}
        <div className="glass-panel p-5 border-zinc-800/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-6">
            <Bot size={16} className="text-brand-indigo" />
            <span>Daily AI Requests Volume</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={currentData.aiRequests}>
                {customGrid}
                <XAxis dataKey="name" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                {customTooltip}
                <Bar dataKey="Requests" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={35} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Activity Line Chart */}
        <div className="glass-panel p-5 border-zinc-800/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-6">
            <Zap size={16} className="text-brand-emerald" />
            <span>Monthly Infrastructure Activities</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={currentData.activity}>
                {customGrid}
                <XAxis dataKey="name" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                {customTooltip}
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="API" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="Webhook" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Trend Area Chart */}
        <div className="glass-panel p-5 border-zinc-800/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-6">
            <DollarSign size={16} className="text-brand-rose" />
            <span>Revenue Trajectory ($)</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentData.revenue}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                {customGrid}
                <XAxis dataKey="name" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                {customTooltip}
                <Area type="monotone" dataKey="Revenue" stroke="#ec4899" strokeWidth={2} fillOpacity={1} fill="url(#revGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Popular Financial Topics Chart */}
        <div className="glass-panel p-5 border-zinc-800/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-6">
            <PieIcon size={16} className="text-brand-purple" />
            <span>AI Advice Request Topics</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={financeTopicsData} layout="vertical">
                <CartesianGrid stroke="#1c1c1f" strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="name" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} width={100} />
                {customTooltip}
                <Bar dataKey="value" fill="#8b5cf6" radius={[0, 6, 6, 0]} maxBarSize={15} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Workflow Success Rate Line Chart */}
        <div className="glass-panel p-5 border-zinc-800/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-6">
            <Zap size={16} className="text-brand-emerald" />
            <span>Workflow Success Yield (7d)</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={workflowSuccessData}>
                <defs>
                  <linearGradient id="successGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                {customGrid}
                <XAxis dataKey="name" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} domain={[90, 100]} />
                {customTooltip}
                <Area type="monotone" dataKey="SuccessRate" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#successGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Locations Chart */}
        <div className="glass-panel p-5 border-zinc-800/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-6">
            <MapPin size={16} className="text-brand-rose" />
            <span>Top Active Locations</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={locationData}>
                {customGrid}
                <XAxis dataKey="name" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                {customTooltip}
                <Bar dataKey="Count" fill="#f43f5e" radius={[6, 6, 0, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device Usage Pie Chart */}
        <div className="glass-panel p-5 border-zinc-800/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-6">
            <Tablet size={16} className="text-brand-amber" />
            <span>Platform Device Sessions</span>
          </div>
          <div className="h-64 flex items-center justify-center">
            <div className="w-1/2 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceUsageData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {deviceUsageData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={deviceColors[index % deviceColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(9, 9, 11, 0.85)', borderColor: 'rgba(63, 63, 70, 0.4)', borderRadius: '12px', color: '#fff' }}
                    itemStyle={{ fontSize: '11px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="w-1/2 space-y-3 pl-6 border-l border-zinc-900">
              {deviceUsageData.map((item, idx) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-semibold">
                    <div className="w-3 h-3 rounded-md" style={{ backgroundColor: deviceColors[idx] }} />
                    <span className="text-zinc-400">{item.name}</span>
                  </div>
                  <span className="text-white font-bold">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Analytics;
