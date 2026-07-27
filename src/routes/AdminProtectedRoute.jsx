import React, { useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Compass } from 'lucide-react';

export const AdminProtectedRoute = ({ children }) => {
  const location = useLocation();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const checkLocalSession = () => {
      const isLocalAuth = localStorage.getItem('admin_authenticated') === 'true';
      if (isLocalAuth) {
        return { user: { email: 'royprashant.ar@gmail.com' } };
      }
      return null;
    };

    const localSession = checkLocalSession();
    if (localSession) {
      setSession(localSession);
      setLoading(false);
    }

    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    // Check existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (isMounted) {
        setSession(session || checkLocalSession());
        setLoading(false);
      }
    });

    // Listen to Auth State Changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (isMounted) {
        setSession(session || checkLocalSession());
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center space-y-4 text-neutral-400 font-mono text-xs">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 animate-spin">
          <Compass className="w-6 h-6" />
        </div>
        <p className="uppercase tracking-widest">Verifying Admin Session Credentials...</p>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return children;
};
