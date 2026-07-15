import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Trash2, 
  UserMinus, 
  UserCheck, 
  Edit3, 
  Eye, 
  X,
  Mail,
  User,
  ShieldCheck,
  Calendar,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UserManagement = () => {
  const { 
    users, 
    addUser, 
    editUser, 
    suspendUser, 
    deleteUser, 
    searchTerm, 
    setSearchTerm 
  } = useDashboard();

  // Modals status
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  
  // Active selected user for modals
  const [selectedUser, setSelectedUser] = useState(null);

  // New user form states
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState('Premium User');

  // Filtered users by global/local search
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAddModal = () => {
    setNewName('');
    setNewEmail('');
    setNewRole('Premium User');
    setAddModalOpen(true);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newName || !newEmail) {
      alert("Name and email are required.");
      return;
    }
    addUser({ name: newName, email: newEmail, role: newRole });
    setAddModalOpen(false);
  };

  const handleOpenEditModal = (user) => {
    setSelectedUser(user);
    setNewName(user.name);
    setNewEmail(user.email);
    setNewRole(user.role);
    setEditModalOpen(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!newName || !newEmail) return;
    editUser(selectedUser.id, { name: newName, email: newEmail, role: newRole });
    setEditModalOpen(false);
  };

  const handleOpenViewModal = (user) => {
    setSelectedUser(user);
    setViewModalOpen(true);
  };

  return (
    <div className="space-y-6 select-none">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white m-0">User Directory</h2>
          <p className="text-zinc-500 text-sm mt-1">Audit, modify privileges, and monitor identity credentials.</p>
        </div>
        
        <button
          onClick={handleOpenAddModal}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-indigo to-brand-cyan hover:from-brand-cyan hover:to-brand-indigo text-zinc-950 font-bold rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.35)] hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] transition duration-300 self-start sm:self-center"
        >
          <Plus size={16} />
          <span>Provision User</span>
        </button>
      </div>

      {/* Main Table Panel */}
      <div className="glass-panel border-zinc-800/80 overflow-hidden shadow-2xl">
        {/* Table Filter Top Bar */}
        <div className="p-4 border-b border-zinc-900 flex items-center justify-between gap-4 bg-zinc-900/10">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
            <input 
              type="text" 
              placeholder="Search by name, email, or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-zinc-950/60 hover:bg-zinc-950/80 focus:bg-zinc-950 border border-zinc-800/80 focus:border-zinc-700 pl-10 pr-4 py-2 rounded-xl text-sm text-zinc-200 outline-none transition duration-300"
            />
          </div>
          <div className="text-xs font-semibold text-zinc-500">
            Showing {filteredUsers.length} of {users.length} users
          </div>
        </div>

        {/* Scrollable Table View */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-zinc-900 text-xs font-semibold uppercase tracking-wider text-zinc-500 bg-zinc-900/30">
                <th className="px-6 py-4 font-semibold">Identity</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Access Level</th>
                <th className="px-6 py-4 font-semibold">Availability</th>
                <th className="px-6 py-4 font-semibold">Registered</th>
                <th className="px-6 py-4 font-semibold">Last Session</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            
            <tbody className="divide-y divide-zinc-900/60">
              <AnimatePresence>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-12 text-zinc-500 font-medium text-sm">
                      No matching records found.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map(user => (
                    <motion.tr 
                      key={user.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.2 }}
                      className="hover:bg-zinc-900/25 transition duration-150"
                    >
                      {/* Identity Column */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <img 
                            src={user.avatar} 
                            alt={user.name} 
                            className="w-9 h-9 rounded-xl object-cover ring-1 ring-zinc-800"
                          />
                          <span className="text-sm font-semibold text-white">{user.name}</span>
                        </div>
                      </td>

                      {/* Email Column */}
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-400 font-medium">
                        {user.email}
                      </td>

                      {/* Role Column */}
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-300 font-semibold">
                        <span className="px-2.5 py-1.2 rounded-lg bg-zinc-900/80 border border-zinc-800/80 text-[11px] uppercase tracking-wide">
                          {user.role}
                        </span>
                      </td>

                      {/* Status Column */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-bold border ${
                          user.status === 'Active' 
                            ? 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20' 
                            : 'text-brand-rose bg-brand-rose/10 border-brand-rose/20'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-brand-emerald' : 'bg-brand-rose'}`} />
                          {user.status}
                        </span>
                      </td>

                      {/* Joined Date Column */}
                      <td className="px-6 py-4 whitespace-nowrap text-xs text-zinc-500 font-mono">
                        {user.joinedDate}
                      </td>

                      {/* Last Login Column */}
                      <td className="px-6 py-4 whitespace-nowrap text-xs text-zinc-500 font-mono">
                        {user.lastLogin}
                      </td>

                      {/* Action Dropdowns */}
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenViewModal(user)}
                            className="p-1.5 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white bg-zinc-900/60 hover:bg-zinc-800 transition"
                            title="Inspect Profile"
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            onClick={() => handleOpenEditModal(user)}
                            className="p-1.5 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white bg-zinc-900/60 hover:bg-zinc-800 transition"
                            title="Modify User"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            onClick={() => suspendUser(user.id)}
                            className={`p-1.5 rounded-lg border transition ${
                              user.status === 'Active' 
                                ? 'border-zinc-800 text-zinc-400 hover:text-brand-amber bg-zinc-900/60 hover:bg-brand-amber/10 hover:border-brand-amber/20' 
                                : 'border-brand-amber/30 text-brand-amber bg-brand-amber/10 hover:text-white hover:bg-brand-emerald/10 hover:border-brand-emerald/20'
                            }`}
                            title={user.status === 'Active' ? 'Suspend User' : 'Activate User'}
                          >
                            {user.status === 'Active' ? <UserMinus size={14} /> : <UserCheck size={14} />}
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete user "${user.name}"? This cannot be undone.`)) {
                                deleteUser(user.id);
                              }
                            }}
                            className="p-1.5 rounded-lg border border-zinc-800 text-zinc-400 hover:text-brand-rose bg-zinc-900/60 hover:bg-brand-rose/10 hover:border-brand-rose/20 transition"
                            title="Revoke Identity"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL WINDOWS - Glassmorphic overlays */}

      {/* Add User Modal */}
      <AnimatePresence>
        {addModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setAddModalOpen(false)}
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md glass-panel p-6 border-zinc-800 relative z-10 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
                <h3 className="text-md font-bold text-white">Provision New Identity</h3>
                <button 
                  onClick={() => setAddModalOpen(false)}
                  className="p-1 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Full Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
                    <input 
                      type="text" 
                      required
                      placeholder="Jane Doe"
                      value={newName} 
                      onChange={(e) => setNewName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-zinc-700 pl-10 pr-4 py-2 rounded-xl text-sm text-zinc-200 outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
                    <input 
                      type="email" 
                      required
                      placeholder="jane.doe@example.com"
                      value={newEmail} 
                      onChange={(e) => setNewEmail(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-zinc-700 pl-10 pr-4 py-2 rounded-xl text-sm text-zinc-200 outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Access Role</label>
                  <select 
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-zinc-700 px-4 py-2 rounded-xl text-sm text-zinc-200 outline-none transition cursor-pointer"
                  >
                    <option value="Free User">Free User</option>
                    <option value="Premium User">Premium User</option>
                    <option value="Advisor">Financial Advisor</option>
                    <option value="Admin">Administrator</option>
                  </select>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-900 mt-6">
                  <button 
                    type="button" 
                    onClick={() => setAddModalOpen(false)}
                    className="px-4 py-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 rounded-xl text-xs font-bold text-zinc-400 hover:text-white transition"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-4 py-2 bg-gradient-to-r from-brand-indigo to-brand-cyan text-zinc-950 font-bold rounded-xl text-xs shadow-lg hover:shadow-[0_0_15px_rgba(99,102,241,0.4)] transition"
                  >
                    Provision User
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit User Modal */}
      <AnimatePresence>
        {editModalOpen && selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setEditModalOpen(false)}
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md glass-panel p-6 border-zinc-800 relative z-10 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
                <h3 className="text-md font-bold text-white">Modify User Profile</h3>
                <button 
                  onClick={() => setEditModalOpen(false)}
                  className="p-1 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Full Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
                    <input 
                      type="text" 
                      required
                      value={newName} 
                      onChange={(e) => setNewName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-zinc-700 pl-10 pr-4 py-2 rounded-xl text-sm text-zinc-200 outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
                    <input 
                      type="email" 
                      required
                      value={newEmail} 
                      onChange={(e) => setNewEmail(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-zinc-700 pl-10 pr-4 py-2 rounded-xl text-sm text-zinc-200 outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">Access Role</label>
                  <select 
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-zinc-700 px-4 py-2 rounded-xl text-sm text-zinc-200 outline-none transition cursor-pointer"
                  >
                    <option value="Free User">Free User</option>
                    <option value="Premium User">Premium User</option>
                    <option value="Advisor">Financial Advisor</option>
                    <option value="Admin">Administrator</option>
                  </select>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-900 mt-6">
                  <button 
                    type="button" 
                    onClick={() => setEditModalOpen(false)}
                    className="px-4 py-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 rounded-xl text-xs font-bold text-zinc-400 hover:text-white transition"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-4 py-2 bg-gradient-to-r from-brand-indigo to-brand-cyan text-zinc-950 font-bold rounded-xl text-xs shadow-lg hover:shadow-[0_0_15px_rgba(99,102,241,0.4)] transition"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View User Modal */}
      <AnimatePresence>
        {viewModalOpen && selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setViewModalOpen(false)}
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md glass-panel p-6 border-zinc-800 relative z-10 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
                <h3 className="text-md font-bold text-white">Identity Credentials</h3>
                <button 
                  onClick={() => setViewModalOpen(false)}
                  className="p-1 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-zinc-950/60 border border-zinc-900 rounded-2xl">
                  <img 
                    src={selectedUser.avatar} 
                    alt={selectedUser.name} 
                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-brand-indigo/30"
                  />
                  <div>
                    <h4 className="text-base font-bold text-white">{selectedUser.name}</h4>
                    <p className="text-xs text-zinc-500 font-medium mt-0.5">{selectedUser.email}</p>
                    <span className="inline-block mt-2 px-2 py-0.5 rounded-md bg-brand-indigo/10 border border-brand-indigo/20 text-[10px] text-brand-indigo font-bold uppercase tracking-wider">
                      {selectedUser.role}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-zinc-900/40 border border-zinc-900/60 rounded-xl">
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                      <Calendar size={12} className="text-brand-cyan" />
                      Joined Date
                    </span>
                    <p className="text-sm font-semibold text-zinc-200 mt-1 font-mono">{selectedUser.joinedDate}</p>
                  </div>
                  
                  <div className="p-3 bg-zinc-900/40 border border-zinc-900/60 rounded-xl">
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                      <Clock size={12} className="text-brand-purple" />
                      Last Active
                    </span>
                    <p className="text-sm font-semibold text-zinc-200 mt-1 font-mono truncate">{selectedUser.lastLogin}</p>
                  </div>

                  <div className="p-3 bg-zinc-900/40 border border-zinc-900/60 rounded-xl">
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck size={12} className="text-brand-emerald" />
                      Status
                    </span>
                    <p className="text-sm font-semibold text-zinc-200 mt-1 flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${selectedUser.status === 'Active' ? 'bg-brand-emerald' : 'bg-brand-rose'}`} />
                      {selectedUser.status}
                    </p>
                  </div>

                  <div className="p-3 bg-zinc-900/40 border border-zinc-900/60 rounded-xl">
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                      <User size={12} className="text-brand-rose" />
                      Identifier ID
                    </span>
                    <p className="text-[11px] font-semibold text-zinc-400 mt-1 font-mono truncate">{selectedUser.id}</p>
                  </div>
                </div>

                <div className="border-t border-zinc-900 pt-4 mt-6 flex justify-end">
                  <button 
                    onClick={() => setViewModalOpen(false)}
                    className="px-4 py-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 rounded-xl text-xs font-bold text-zinc-400 hover:text-white transition"
                  >
                    Close Directory Card
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default UserManagement;
