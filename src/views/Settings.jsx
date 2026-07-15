import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  User, 
  Settings as SettingsIcon, 
  Key, 
  Cpu, 
  ShieldAlert, 
  BellRing, 
  Layers, 
  Check, 
  Plus, 
  Trash2, 
  ToggleLeft, 
  ToggleRight,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion } from 'framer-motion';

const Settings = () => {
  const { 
    settings, 
    setSettings, 
    addApiKey, 
    deleteApiKey, 
    toggleApiKeyStatus, 
    updateAiConfig 
  } = useDashboard();

  const [activeSection, setActiveSection] = useState('Profile');
  
  // Profile form states
  const [profileName, setProfileName] = useState(settings.profile.name);
  const [profileEmail, setProfileEmail] = useState(settings.profile.email);
  
  // New API key states
  const [newKeyName, setNewKeyName] = useState('');
  
  // AI Config states
  const [aiModel, setAiModel] = useState(settings.aiConfig.defaultModel);
  const [aiTemp, setAiTemp] = useState(settings.aiConfig.temperature);
  const [aiTokens, setAiTokens] = useState(settings.aiConfig.maxTokens);
  const [aiPrompt, setAiPrompt] = useState(settings.aiConfig.systemPrompt);

  // Toggle API Key visibility
  const [visibleKeys, setVisibleKeys] = useState({});

  const toggleKeyVisibility = (id) => {
    setVisibleKeys(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    setSettings(prev => ({
      ...prev,
      profile: {
        ...prev.profile,
        name: profileName,
        email: profileEmail
      }
    }));
    alert('Admin profile updated successfully.');
  };

  const handleApiKeySubmit = (e) => {
    e.preventDefault();
    if (!newKeyName) return;
    addApiKey(newKeyName);
    setNewKeyName('');
  };

  const handleAiSave = (e) => {
    e.preventDefault();
    updateAiConfig({
      defaultModel: aiModel,
      temperature: parseFloat(aiTemp),
      maxTokens: parseInt(aiTokens),
      systemPrompt: aiPrompt
    });
    alert('AI default configurations saved.');
  };

  const menuSections = [
    { key: 'Profile', label: 'Admin Profile', icon: User },
    { key: 'AIConfig', label: 'AI Configuration', icon: Cpu },
    { key: 'APIKeys', label: 'API Credentials', icon: Key },
    { key: 'Security', label: 'Security & Auth', icon: ShieldAlert },
    { key: 'Notifications', label: 'Alert Channels', icon: BellRing },
    { key: 'Preferences', label: 'System Settings', icon: SettingsIcon },
  ];

  return (
    <div className="space-y-8 select-none">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white m-0">Settings Console</h2>
        <p className="text-zinc-500 text-sm mt-1">Configure user accounts, API connections, database caches, and AI engines.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        
        {/* Left Side Section menu */}
        <div>
          <div className="glass-panel p-4 border-zinc-800/80 space-y-1">
            {menuSections.map(sec => {
              const Icon = sec.icon;
              const isActive = activeSection === sec.key;
              return (
                <button
                  key={sec.key}
                  onClick={() => setActiveSection(sec.key)}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl font-semibold text-xs border transition duration-200 ${
                    isActive 
                      ? 'bg-zinc-900 text-white border-brand-indigo/60 shadow-[0_0_10px_rgba(99,102,241,0.1)]' 
                      : 'bg-transparent border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
                  }`}
                >
                  <Icon size={14} className={isActive ? 'text-brand-cyan' : 'text-zinc-500'} />
                  <span>{sec.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side Settings Workspace */}
        <div className="xl:col-span-3">
          
          {/* PROFILE SECTION */}
          {activeSection === 'Profile' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-6 border-zinc-800/80 space-y-6"
            >
              <div className="border-b border-zinc-900 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-zinc-400">Admin Profile Info</h3>
                <p className="text-xs text-zinc-500 mt-1">Edit credentials of the active administrative account.</p>
              </div>

              <form onSubmit={handleProfileSave} className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-zinc-950/60 border border-zinc-900 rounded-2xl w-fit">
                  <img 
                    src={settings.profile.avatar} 
                    alt="Profile Avatar" 
                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-brand-indigo/20"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{settings.profile.name}</h4>
                    <p className="text-xs text-zinc-500">{settings.profile.role}</p>
                    <button 
                      type="button" 
                      onClick={() => alert('File upload dialog opened (Avatar upload is disabled in demo mode).')}
                      className="text-[10px] text-brand-cyan hover:underline font-bold mt-2 block"
                    >
                      Update Avatar Photo
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={profileName} 
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 px-4 py-2 rounded-xl text-sm outline-none transition"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={profileEmail} 
                      onChange={(e) => setProfileEmail(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 px-4 py-2 rounded-xl text-sm outline-none transition"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-zinc-900 mt-6">
                  <button 
                    type="submit" 
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-indigo to-brand-cyan text-zinc-950 font-bold rounded-xl text-xs shadow-md transition hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                  >
                    <Check size={14} />
                    <span>Save Profile</span>
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* AI CONFIGURATION SECTION */}
          {activeSection === 'AIConfig' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-6 border-zinc-800/80 space-y-6"
            >
              <div className="border-b border-zinc-900 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-zinc-400">Global AI Rules</h3>
                <p className="text-xs text-zinc-500 mt-1">Configure models and default parameters for language advisory endpoints.</p>
              </div>

              <form onSubmit={handleAiSave} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Default Model</label>
                    <select 
                      value={aiModel}
                      onChange={(e) => setAiModel(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 px-4 py-2 rounded-xl text-sm outline-none cursor-pointer text-zinc-300"
                    >
                      <option value="Claude 3.5 Sonnet">Claude 3.5 Sonnet (Recommended)</option>
                      <option value="GPT-4o">GPT-4o (OpenAI)</option>
                      <option value="Mistral Large">Mistral Large (Mistral AI)</option>
                      <option value="Llama 3.1 70B">Llama 3.1 70B (Meta)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Temperature ({aiTemp})</label>
                    <input 
                      type="range" 
                      min="0" 
                      max="1.2" 
                      step="0.1"
                      value={aiTemp} 
                      onChange={(e) => setAiTemp(e.target.value)}
                      className="w-full h-8 bg-zinc-950 border border-zinc-850 rounded-xl px-2 py-1 outline-none transition accent-brand-cyan"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Max Token Output</label>
                    <input 
                      type="number" 
                      required
                      value={aiTokens} 
                      onChange={(e) => setAiTokens(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 px-4 py-2 rounded-xl text-sm outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Default System Instructions</label>
                  <textarea 
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    rows={4}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 p-4 rounded-xl text-xs outline-none transition font-sans text-zinc-300 leading-relaxed"
                  />
                </div>

                <div className="flex justify-end pt-4 border-t border-zinc-900 mt-6">
                  <button 
                    type="submit" 
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-indigo to-brand-cyan text-zinc-950 font-bold rounded-xl text-xs shadow-md transition hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                  >
                    <Check size={14} />
                    <span>Save Configuration</span>
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* API KEYS SECTION */}
          {activeSection === 'APIKeys' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-6 border-zinc-800/80 space-y-6"
            >
              <div className="border-b border-zinc-900 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-zinc-400">Gateway API Keys</h3>
                <p className="text-xs text-zinc-500 mt-1">Manage API credentials for external databases and payment integrations.</p>
              </div>

              {/* Generate new key form */}
              <form onSubmit={handleApiKeySubmit} className="flex gap-4 items-end bg-zinc-950/40 p-4 border border-zinc-900 rounded-2xl">
                <div className="flex-1">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Key Label Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. OpenAI Dev Server"
                    value={newKeyName} 
                    onChange={(e) => setNewKeyName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-zinc-700 px-4 py-2 rounded-xl text-sm outline-none transition"
                  />
                </div>
                <button 
                  type="submit"
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-xs font-bold text-brand-cyan rounded-xl transition"
                >
                  <Plus size={14} />
                  <span>Generate Key</span>
                </button>
              </form>

              {/* List of keys */}
              <div className="space-y-3">
                {settings.apiKeys.map(keyObj => (
                  <div 
                    key={keyObj.id} 
                    className="p-3 bg-zinc-950/60 border border-zinc-900 hover:border-zinc-800 transition rounded-xl flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-zinc-200">{keyObj.name}</p>
                      
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-[10px] font-mono text-zinc-500 select-all leading-none bg-zinc-900 px-2 py-1 rounded border border-zinc-850">
                          {visibleKeys[keyObj.id] 
                            ? keyObj.key.replace(/•/g, '') // Mock actual reveal
                            : keyObj.key
                          }
                        </span>
                        
                        <button 
                          onClick={() => toggleKeyVisibility(keyObj.id)}
                          className="text-zinc-500 hover:text-white transition"
                        >
                          {visibleKeys[keyObj.id] ? <EyeOff size={12} /> : <Eye size={12} />}
                        </button>
                        
                        <span className="text-[9px] text-zinc-500 font-semibold font-mono">Created: {keyObj.created}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {/* Active/Inactive status toggle */}
                      <button
                        onClick={() => toggleApiKeyStatus(keyObj.id)}
                        className="text-zinc-500 hover:text-white transition"
                        title={keyObj.status === 'Active' ? 'Deactivate Key' : 'Activate Key'}
                      >
                        {keyObj.status === 'Active' ? (
                          <ToggleRight size={26} className="text-brand-emerald" />
                        ) : (
                          <ToggleLeft size={26} className="text-zinc-700" />
                        )}
                      </button>

                      <button
                        onClick={() => deleteApiKey(keyObj.id)}
                        className="p-1.5 rounded-lg border border-zinc-900 text-zinc-500 hover:text-brand-rose hover:bg-brand-rose/10 hover:border-brand-rose/20 transition"
                        title="Revoke Key"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* SECURITY SECTION */}
          {activeSection === 'Security' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-6 border-zinc-800/80 space-y-6"
            >
              <div className="border-b border-zinc-900 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-zinc-400">Security Credentials</h3>
                <p className="text-xs text-zinc-500 mt-1">Configure MFA, whitelist IPs, and monitor connection security.</p>
              </div>

              <div className="space-y-4 text-xs font-semibold">
                <div className="flex items-center justify-between p-3.5 bg-zinc-950/60 border border-zinc-900 rounded-xl hover:border-zinc-800 transition">
                  <div>
                    <span className="text-zinc-300 text-sm">Two-Factor Authentication (2FA)</span>
                    <p className="text-[10px] text-zinc-500 font-medium mt-0.5">Enforces time-based codes via Google Authenticator.</p>
                  </div>
                  <button 
                    onClick={() => {
                      setSettings(prev => ({
                        ...prev,
                        security: { ...prev.security, mfaEnabled: !prev.security.mfaEnabled }
                      }));
                    }}
                    className="text-zinc-400 hover:text-white transition"
                  >
                    {settings.security.mfaEnabled ? (
                      <ToggleRight size={30} className="text-brand-cyan" />
                    ) : (
                      <ToggleLeft size={30} className="text-zinc-700" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-zinc-950/60 border border-zinc-900 rounded-xl hover:border-zinc-800 transition">
                  <div className="flex-1">
                    <span className="text-zinc-300 text-sm">Session Inactivity Timeout</span>
                    <p className="text-[10px] text-zinc-500 font-medium mt-0.5">Force sign out after inactivity period.</p>
                  </div>
                  <select 
                    value={settings.security.sessionTimeout}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      security: { ...prev.security, sessionTimeout: e.target.value }
                    }))}
                    className="bg-zinc-950 border border-zinc-850 px-3 py-1.5 rounded-lg outline-none cursor-pointer text-zinc-400 text-xs font-bold"
                  >
                    <option value="15 mins">15 minutes</option>
                    <option value="30 mins">30 minutes</option>
                    <option value="1 hour">1 hour</option>
                    <option value="4 hours">4 hours</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <span className="text-zinc-400 block uppercase tracking-wider text-[10px]">Whitelisted Server IPs</span>
                  <input 
                    type="text" 
                    value={settings.security.ipWhitelist}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      security: { ...prev.security, ipWhitelist: e.target.value }
                    }))}
                    className="w-full bg-zinc-950 border border-zinc-850 px-4 py-2 rounded-xl text-sm outline-none text-zinc-300"
                  />
                  <p className="text-[9px] text-zinc-600">Separate multiple addresses with commas. Only whitelisted clients can access endpoints.</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* ALERT CHANNELS */}
          {activeSection === 'Notifications' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-6 border-zinc-800/80 space-y-6"
            >
              <div className="border-b border-zinc-900 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-zinc-400">Alert Notification Channels</h3>
                <p className="text-xs text-zinc-500 mt-1">Configure Slack channels and email routes for alert reports.</p>
              </div>

              <div className="space-y-3 font-semibold text-xs text-zinc-300">
                <div className="flex items-center justify-between p-3.5 bg-zinc-950/60 border border-zinc-900 rounded-xl hover:border-zinc-800 transition">
                  <div>
                    <span className="text-sm">Email Security Warnings</span>
                    <p className="text-[10px] text-zinc-500 font-medium mt-0.5">Route system health alerts to superadmin email.</p>
                  </div>
                  <button 
                    onClick={() => setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, emailAlerts: !prev.notifications.emailAlerts }
                    }))}
                    className="transition text-zinc-500 hover:text-white"
                  >
                    {settings.notifications.emailAlerts ? <ToggleRight size={28} className="text-brand-cyan" /> : <ToggleLeft size={28} className="text-zinc-700" />}
                  </button>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-zinc-950/60 border border-zinc-900 rounded-xl hover:border-zinc-800 transition">
                  <div>
                    <span className="text-sm">Slack Hook Broadcasts</span>
                    <p className="text-[10px] text-zinc-500 font-medium mt-0.5">Transmit workflow errors to #infra-alerts slack channel.</p>
                  </div>
                  <button 
                    onClick={() => setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, slackAlerts: !prev.notifications.slackAlerts }
                    }))}
                    className="transition text-zinc-500 hover:text-white"
                  >
                    {settings.notifications.slackAlerts ? <ToggleRight size={28} className="text-brand-cyan" /> : <ToggleLeft size={28} className="text-zinc-700" />}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* SYSTEM PREFERENCES */}
          {activeSection === 'Preferences' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-6 border-zinc-800/80 space-y-6"
            >
              <div className="border-b border-zinc-900 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-zinc-400">System Preferences</h3>
                <p className="text-xs text-zinc-500 mt-1">Configure workspace caching limits and database backups.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-semibold text-zinc-300">
                <div className="space-y-1.5">
                  <span className="text-zinc-500 uppercase tracking-wider text-[10px]">Data Refresh Sync Rate</span>
                  <select 
                    value={settings.preferences.refreshRate}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      preferences: { ...prev.preferences, refreshRate: e.target.value }
                    }))}
                    className="w-full bg-zinc-950 border border-zinc-850 px-4 py-2 rounded-xl text-sm outline-none text-zinc-400 font-bold cursor-pointer"
                  >
                    <option value="5 seconds">5 seconds (Optimal)</option>
                    <option value="15 seconds">15 seconds</option>
                    <option value="1 minute">1 minute</option>
                    <option value="Manual Only">Manual Refresh Only</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <span className="text-zinc-500 uppercase tracking-wider text-[10px]">DB Backups Routine</span>
                  <select 
                    value={settings.preferences.backupSchedule}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      preferences: { ...prev.preferences, backupSchedule: e.target.value }
                    }))}
                    className="w-full bg-zinc-950 border border-zinc-850 px-4 py-2 rounded-xl text-sm outline-none text-zinc-400 font-bold cursor-pointer"
                  >
                    <option value="Hourly">Hourly Incremental</option>
                    <option value="Daily">Daily Snapshot</option>
                    <option value="Weekly">Weekly Archives</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

        </div>

      </div>
    </div>
  );
};

export default Settings;
