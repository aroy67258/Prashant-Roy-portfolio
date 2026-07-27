import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useToast } from '../../context/ToastContext';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Mail, Trash2, CheckCircle2 } from 'lucide-react';

export const AdminInquiries = () => {
  const { inquiries, updateInquiryStatus, deleteInquiry } = usePortfolio();
  const { addToast } = useToast();
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = () => {
    if (deletingId) {
      deleteInquiry(deletingId);
      addToast('Client inquiry removed', 'error');
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold font-heading text-neutral-100">Client Inquiries Manager</h1>
        <p className="text-xs text-neutral-400">Review project briefs and contact form submissions.</p>
      </div>

      {inquiries.length === 0 ? (
        <div className="text-center py-16 bg-neutral-900 rounded-2xl border border-neutral-800">
          <Mail className="w-8 h-8 text-neutral-500 mx-auto mb-2" />
          <p className="text-neutral-400 text-sm">No client inquiries received yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inq) => (
            <div key={inq.id} className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800/80 pb-4">
                <div>
                  <h3 className="font-heading font-bold text-neutral-100 text-base">{inq.name}</h3>
                  <p className="text-xs font-mono text-neutral-400 flex items-center gap-2 mt-0.5">
                    <span>{inq.email}</span>
                    <span>•</span>
                    <span>{inq.phone && String(inq.phone).trim() ? inq.phone : 'No Phone Provided'}</span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Badge variant={inq.status === 'Unread' ? 'amber' : 'emerald'}>{inq.status}</Badge>
                  <span className="text-xs font-mono text-neutral-500">
                    {inq.date
                      ? inq.date.includes('T')
                        ? new Date(inq.date).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
                        : inq.date
                      : 'Just now'}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="grid grid-cols-2 gap-4 bg-neutral-950 p-3 rounded-xl border border-neutral-800 font-mono">
                  <div>
                    <span className="text-neutral-500 block uppercase">Project Category</span>
                    <span className="text-neutral-200">{inq.projectType || 'Not Provided'}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block uppercase">Estimated Budget</span>
                    <span className="text-amber-400 font-bold">
                      {inq.budget && String(inq.budget).trim() ? inq.budget : 'Not Provided'}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <span className="text-neutral-400 block font-mono text-[10px] uppercase mb-1">Brief Description</span>
                  <p className="text-neutral-200 text-xs leading-relaxed bg-neutral-950 p-4 rounded-xl border border-neutral-800">
                    "{inq.message}"
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex gap-2">
                  {inq.status === 'Unread' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        updateInquiryStatus(inq.id, 'Replied');
                        addToast(`Marked inquiry from ${inq.name} as replied`, 'success');
                      }}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mark as Replied</span>
                    </Button>
                  )}
                </div>

                <button
                  onClick={() => setDeletingId(inq.id)}
                  className="p-2 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-neutral-800 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deletingId)}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDelete}
        title="Delete Inquiry Brief"
        message="Are you sure you want to permanently delete this client inquiry?"
      />
    </div>
  );
};
