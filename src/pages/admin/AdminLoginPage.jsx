import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Compass, ArrowRight, Eye, EyeOff } from 'lucide-react';

export const AdminLoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || '/admin/dashboard';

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
              addToast(`Welcome back, ${data.user.email.split('@')[0]}!`, 'success');
              navigate(from, { replace: true });
              return;
            }
          } catch (spErr) {
            console.warn('[Supabase Auth Notice]', spErr);
          }
        }
        localStorage.setItem('admin_authenticated', 'true');
        addToast('Welcome back to Studio CMS!', 'success');
        navigate(from, { replace: true });
        return;
      }

      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) {
          throw error;
        }

        addToast(`Welcome back, ${data.user.email.split('@')[0]}!`, 'success');
        navigate(from, { replace: true });
        return;
      }

      throw new Error('Invalid email or password credentials.');
    } catch (err) {
      console.error('[Studio CMS Login Error]', err);
      addToast(err.message || 'Invalid credentials provided.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col justify-center items-center p-6 relative overflow-hidden text-neutral-100 font-sans">
      {/* Background Architectural Grid Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="w-full max-w-md space-y-8 relative z-10">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-2">
            <Compass className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold font-heading tracking-tight text-neutral-100">Studio CMS</h1>
        </div>

        {/* Login Form Card */}
        <div className="bg-neutral-900/80 backdrop-blur border border-neutral-800 p-8 rounded-3xl space-y-6 shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-5">
            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-neutral-400 hover:text-neutral-200 transition-colors focus:outline-none cursor-pointer p-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />

            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={loading}
              className="w-full justify-center text-xs font-mono font-bold py-3 mt-2"
            >
              <span>{loading ? 'Authenticating...' : 'SIGN IN TO STUDIO CMS'}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
