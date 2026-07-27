import React, { useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useToast } from '../../context/ToastContext';
import { Lock, Mail, ShieldCheck, LogOut } from 'lucide-react';

export const AdminLoginModal = ({ isOpen, onClose, onAuthChange }) => {
  const { addToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState(null);

  useEffect(() => {
    const isLocalAuth = localStorage.getItem('admin_authenticated') === 'true';
    if (isLocalAuth) {
      const localSess = { user: { email: 'royprashant.ar@gmail.com' } };
      setSession(localSess);
      if (onAuthChange) onAuthChange(localSess);
    }

    if (!isSupabaseConfigured) return;
    supabase.auth.getSession().then(({ data: { session } }) => {
      const activeSess = session || (localStorage.getItem('admin_authenticated') === 'true' ? { user: { email: 'royprashant.ar@gmail.com' } } : null);
      setSession(activeSess);
      if (onAuthChange) onAuthChange(activeSess);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const activeSess = session || (localStorage.getItem('admin_authenticated') === 'true' ? { user: { email: 'royprashant.ar@gmail.com' } } : null);
      setSession(activeSess);
      if (onAuthChange) onAuthChange(activeSess);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (email === 'royprashant.ar@gmail.com' && password === 'prashant@11') {
        if (isSupabaseConfigured) {
          try {
            const { data, error } = await supabase.auth.signInWithPassword({
              email,
              password
            });
            if (!error && data?.session) {
              addToast('Admin authentication successful!', 'success');
              onClose();
              return;
            }
          } catch (spErr) {
            console.warn('[Supabase Auth Warning]', spErr);
          }
        }
        localStorage.setItem('admin_authenticated', 'true');
        addToast('Admin authentication successful!', 'success');
        onClose();
        return;
      }

      if (!isSupabaseConfigured) {
        addToast('Invalid credentials provided.', 'error');
        return;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        throw error;
      }

      addToast('Admin authentication successful!', 'success');
      onClose();
    } catch (err) {
      addToast(err.message || 'Login failed. Please check credentials.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    localStorage.removeItem('admin_authenticated');
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setSession(null);
    addToast('Admin session logged out', 'info');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={session ? 'Admin Account Active' : 'CMS Admin Authentication'}>
      {session ? (
        <div className="space-y-4">
          <div className="p-4 bg-emerald-950/30 border border-emerald-800 rounded-xl flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <div>
              <p className="text-xs font-semibold text-neutral-200">Authenticated Session</p>
              <p className="text-[11px] font-mono text-neutral-400">{session.user.email}</p>
            </div>
          </div>
          <Button variant="danger" size="sm" onClick={handleLogout} className="w-full justify-center">
            <LogOut className="w-4 h-4" />
            <span>Sign Out Admin Session</span>
          </Button>
        </div>
      ) : (
        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            label="Admin Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            icon={<Mail className="w-4 h-4 text-neutral-500" />}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            icon={<Lock className="w-4 h-4 text-neutral-500" />}
          />
          <div className="pt-2 flex justify-end gap-3">
            <Button type="button" variant="secondary" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" disabled={loading}>
              <ShieldCheck className="w-4 h-4" />
              <span>{loading ? 'Authenticating...' : 'Sign In as Admin'}</span>
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
