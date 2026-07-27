import React from 'react';
import { isSupabaseConfigured } from '../../lib/supabase';
import { Badge } from '../../components/ui/Badge';
import { Database, ShieldCheck, HardDrive, Terminal } from 'lucide-react';

export const AdminSettings = () => {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-bold font-heading text-neutral-100">CMS & Backend Readiness Settings</h1>
        <p className="text-xs text-neutral-400">System diagnostic, state management status, and backend connectivity audit.</p>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-6">
        <h2 className="text-sm font-semibold font-mono text-amber-400 uppercase">Phase 2 Architecture Audit</h2>

        <div className="space-y-4">
          <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <HardDrive className="w-5 h-5 text-amber-500" />
              <div>
                <p className="text-xs font-semibold text-neutral-200">Local State Abstraction Layer</p>
                <p className="text-[10px] text-neutral-500 font-mono">PortfolioContext initialized with structured schemas</p>
              </div>
            </div>
            <Badge variant="emerald">Active</Badge>
          </div>

          <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className="w-5 h-5 text-amber-500" />
              <div>
                <p className="text-xs font-semibold text-neutral-200">Supabase Backend Binding</p>
                <p className="text-[10px] text-neutral-500 font-mono">
                  {isSupabaseConfigured ? 'Ready for Phase 3 sync' : 'Pending Phase 3 database connection'}
                </p>
              </div>
            </div>
            <Badge variant={isSupabaseConfigured ? 'emerald' : 'amber'}>
              {isSupabaseConfigured ? 'Connected' : 'Phase 3 Standby'}
            </Badge>
          </div>

          <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-amber-500" />
              <div>
                <p className="text-xs font-semibold text-neutral-200">Public & Admin Isolation</p>
                <p className="text-[10px] text-neutral-500 font-mono">Separate public layout & admin CMS layout</p>
              </div>
            </div>
            <Badge variant="emerald">Verified</Badge>
          </div>
        </div>
      </div>
    </div>
  );
};
