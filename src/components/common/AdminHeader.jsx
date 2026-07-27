import React, { useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { Database, User, FileText, KeyRound, ShieldCheck } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useToast } from '../../context/ToastContext';
import { AdminLoginModal } from './AdminLoginModal';

export const AdminHeader = () => {
  const { resumePdf } = usePortfolio();
  const { addToast } = useToast();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [session, setSession] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => setSession(session));
    return () => subscription.unsubscribe();
  }, []);

  const handleResumePreview = () => {
    if (resumePdf && resumePdf.pdfUrl) {
      window.open(resumePdf.pdfUrl, '_blank', 'noopener,noreferrer');
    } else {
      addToast('No Resume PDF uploaded.', 'error');
    }
  };

  return (
    <header className="h-20 bg-neutral-900/50 backdrop-blur border-b border-neutral-800 px-8 flex items-center justify-between shrink-0">
      <div>
        <h1 className="text-sm font-semibold text-neutral-200">Architect Portfolio CMS</h1>
        <p className="text-xs text-neutral-400">Content Management & Project Publishing</p>
      </div>

      <div className="flex items-center gap-3 text-xs font-mono">
        {/* Resume Preview Button */}
        <button
          type="button"
          onClick={handleResumePreview}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20 hover:border-amber-500/50 transition-colors cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Resume Preview</span>
        </button>

        {/* Supabase Status Indicator */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${
          isSupabaseConfigured 
            ? 'bg-emerald-950/40 border-emerald-800 text-emerald-400' 
            : 'bg-amber-950/40 border-amber-800 text-amber-400'
        }`}>
          <Database className="w-3.5 h-3.5" />
          <span>{isSupabaseConfigured ? 'Supabase Connected' : 'Env Setup Needed'}</span>
        </div>

        {/* User Badge / Login Trigger */}
        <button
          onClick={() => setIsLoginModalOpen(true)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
            session 
              ? 'bg-emerald-950/60 border-emerald-700 text-emerald-300' 
              : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:border-amber-500/50'
          }`}
        >
          {session ? <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> : <User className="w-3.5 h-3.5 text-amber-400" />}
          <span>{session ? session.user.email.split('@')[0] : 'Admin Login'}</span>
        </button>
      </div>

      <AdminLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onAuthChange={setSession}
      />
    </header>
  );
};
