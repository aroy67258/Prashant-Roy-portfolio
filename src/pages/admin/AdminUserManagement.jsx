import React, { useState, useEffect } from 'react';
import { useToast } from '../../context/ToastContext';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { ShieldCheck, UserPlus, KeyRound, CheckCircle2 } from 'lucide-react';

export const AdminUserManagement = () => {
  const { addToast } = useToast();
  const [users, setUsers] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'Editor' });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const loadUsers = async () => {
    if (!isSupabaseConfigured) return;
    const { data, error } = await supabase.from('admin_users').select('*').order('created_at');
    if (!error && data) {
      setUsers(
        data.map((u) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          role: u.role,
          status: u.status,
          lastLogin: new Date(u.last_login || u.created_at).toLocaleString()
        }))
      );
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) {
      addToast('Name and email are required!', 'error');
      return;
    }

    const item = {
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      status: 'Active'
    };

    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('admin_users').insert(item).select().single();
      if (error) {
        addToast(error.message, 'error');
        return;
      }
    }

    addToast(`Admin user ${newUser.name} created!`, 'success');
    setIsAddModalOpen(false);
    setNewUser({ name: '', email: '', role: 'Editor' });
    loadUsers();
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      addToast('New passwords do not match!', 'error');
      return;
    }

    if (isSupabaseConfigured && supabase.auth.getUser()) {
      const { error } = await supabase.auth.updateUser({ password: passwordForm.newPassword });
      if (error) {
        addToast(`Failed to update password: ${error.message}`, 'error');
        return;
      }
    }

    addToast('Admin security password updated successfully!', 'success');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold font-heading text-neutral-100">User Management CMS Module</h1>
        <p className="text-xs text-neutral-400">Manage administrative accounts, role privileges, and security credentials (Supabase Auth & DB connected).</p>
      </div>

      {/* Users Table */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden space-y-4 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold font-heading text-amber-400 uppercase">Administrator Accounts</h2>
          <Button variant="secondary" size="sm" onClick={() => setIsAddModalOpen(true)}>
            <UserPlus className="w-3.5 h-3.5" />
            <span>Add Administrator</span>
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-800 text-[10px] font-mono text-neutral-400 uppercase">
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Last Login</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800 text-xs font-sans text-neutral-200">
              {users.map((usr) => (
                <tr key={usr.id} className="hover:bg-neutral-850">
                  <td className="py-3 px-4 font-semibold text-neutral-100">{usr.name}</td>
                  <td className="py-3 px-4 text-neutral-400 font-mono text-[11px]">{usr.email}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {usr.role}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800">
                      {usr.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-neutral-400 font-mono text-[10px]">{usr.lastLogin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Security Credentials */}
      <form onSubmit={handlePasswordSubmit} className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-6">
        <h2 className="text-sm font-semibold font-heading text-amber-400 uppercase flex items-center gap-2">
          <KeyRound className="w-4 h-4" />
          <span>Update Admin Security Password</span>
        </h2>

        <div className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            value={passwordForm.currentPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="New Security Password"
              type="password"
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
            />
            <Input
              label="Confirm New Security Password"
              type="password"
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Button type="submit" variant="primary" size="sm">
            <ShieldCheck className="w-4 h-4" />
            <span>Update Password</span>
          </Button>
        </div>
      </form>

      {/* Add User Modal */}
      {isAddModalOpen && (
        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Administrator Account">
          <form onSubmit={handleAddUser} className="space-y-4">
            <Input
              label="Full Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              required
            />
            <Input
              label="Email Address"
              type="email"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              required
            />
            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1">Role Privilege</label>
              <select
                value={newUser.role}
                onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2.5 text-xs font-mono text-neutral-200"
              >
                <option value="Super Administrator">Super Administrator</option>
                <option value="Editor">Editor</option>
                <option value="Viewer">Viewer</option>
              </select>
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <Button type="button" variant="secondary" size="sm" onClick={() => setIsAddModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Save Administrator
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
