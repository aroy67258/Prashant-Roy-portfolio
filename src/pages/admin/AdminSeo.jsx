import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { TextArea } from '../../components/ui/TextArea';
import { useToast } from '../../context/ToastContext';
import { Save, CheckCircle2, Globe, Loader2 } from 'lucide-react';

export const AdminSeo = () => {
  const { siteSettings, setSiteSettings } = usePortfolio();
  const { addToast } = useToast();
  const [formData, setFormData] = useState({ ...siteSettings });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await setSiteSettings(formData);
      addToast('SEO Metadata saved successfully!', 'success');
    } catch (err) {
      console.error('SEO save error:', err);
      addToast(err.message || 'Failed to save SEO settings.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-bold font-heading text-neutral-100">SEO & Metadata Settings</h1>
        <p className="text-xs text-neutral-400">Optimize search engine visibility, meta descriptions, and architectural indexing keywords.</p>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800 text-emerald-400 text-xs font-mono flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>SEO Metadata saved!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-6">
        <Input
          label="Meta Title Tag *"
          required
          value={formData.siteTitle}
          onChange={(e) => setFormData({ ...formData, siteTitle: e.target.value })}
        />

        <TextArea
          label="Meta Description *"
          required
          rows={3}
          value={formData.metaDescription}
          onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
        />

        <Input
          label="SEO Keywords (comma separated)"
          value={formData.keywords}
          onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
        />

        <div className="pt-2 flex justify-end">
          <Button type="submit" variant="primary" size="sm">
            <Save className="w-4 h-4" />
            <span>Save SEO Settings</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
