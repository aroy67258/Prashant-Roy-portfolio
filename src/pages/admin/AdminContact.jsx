import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { TextArea } from '../../components/ui/TextArea';
import { Save, Eye, Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react';

export const AdminContact = () => {
  const { contactPage, setContactPage } = usePortfolio();
  const { addToast } = useToast();
  const [formData, setFormData] = useState({ ...contactPage });

  useEffect(() => {
    setFormData({ ...contactPage });
  }, [contactPage]);

  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await setContactPage(formData);
      addToast('Contact page content saved & published!', 'success');
    } catch (err) {
      console.error('Contact page save error:', err);
      addToast(err.message || 'Failed to save contact details.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Category CRUD helpers
  const addCategory = () => {
    setFormData({ ...formData, projectCategories: [...(formData.projectCategories || []), ''] });
  };

  const updateCategory = (idx, value) => {
    const cats = [...(formData.projectCategories || [])];
    cats[idx] = value;
    setFormData({ ...formData, projectCategories: cats });
  };

  const deleteCategory = (idx) => {
    setFormData({ ...formData, projectCategories: (formData.projectCategories || []).filter((_, i) => i !== idx) });
  };

  const moveCategory = (idx, direction) => {
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    const cats = [...(formData.projectCategories || [])];
    if (targetIdx < 0 || targetIdx >= cats.length) return;
    const temp = cats[idx];
    cats[idx] = cats[targetIdx];
    cats[targetIdx] = temp;
    setFormData({ ...formData, projectCategories: cats });
  };

  const VisibilityToggle = ({ label, field }) => (
    <button
      type="button"
      onClick={() => setFormData({ ...formData, [field]: !formData[field] })}
      className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-xs font-sans font-medium border transition-colors cursor-pointer ${
        formData[field] !== false
          ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
          : 'bg-red-500/10 border-red-500/30 text-red-400'
      }`}
    >
      <span>{label}</span>
      <span>{formData[field] !== false ? '✓ Visible' : '✕ Hidden'}</span>
    </button>
  );

  const SocialToggle = ({ label, urlField, showField }) => (
    <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono text-neutral-500 uppercase">{label}</span>
        <button
          type="button"
          onClick={() => setFormData({ ...formData, [showField]: !formData[showField] })}
          className={`px-2 py-0.5 rounded text-[9px] font-mono font-medium border cursor-pointer ${
            formData[showField] !== false
              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
              : 'bg-red-500/10 border-red-500/30 text-red-400'
          }`}
        >
          {formData[showField] !== false ? 'ON' : 'OFF'}
        </button>
      </div>
      <Input
        label="URL"
        value={formData[urlField] || ''}
        onChange={(e) => setFormData({ ...formData, [urlField]: e.target.value })}
        placeholder={`https://${label.toLowerCase()}.com/...`}
      />
    </div>
  );

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold font-heading text-neutral-100">Contact Page CMS</h1>
        <p className="text-xs text-neutral-400">Manage every visible element on the public Contact page — header, studio info, social links, form, map, and SEO.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-6">

        {/* ============================== */}
        {/* 1. PAGE HEADER                 */}
        {/* ============================== */}
        <div className="space-y-4">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">1. Page Header</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Section Label"
              value={formData.sectionLabel || ''}
              onChange={(e) => setFormData({ ...formData, sectionLabel: e.target.value })}
              placeholder="06 / CONSULTATION"
            />
            <Input
              label="Page Title"
              value={formData.pageTitle || ''}
              onChange={(e) => setFormData({ ...formData, pageTitle: e.target.value })}
              placeholder="Contact Studio"
            />
          </div>
          <TextArea
            label="Page Subtitle"
            rows={2}
            value={formData.pageSubtitle || ''}
            onChange={(e) => setFormData({ ...formData, pageSubtitle: e.target.value })}
            placeholder="Inquire about bespoke architectural commissions..."
          />
        </div>

        {/* ============================== */}
        {/* 2. STUDIO INFORMATION          */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">2. Studio Information</h2>

          <Input
            label="Studio Name"
            value={formData.studioName || ''}
            onChange={(e) => setFormData({ ...formData, studioName: e.target.value })}
            placeholder="Prashant Roy Architects & Urbanists"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Address"
              value={formData.address || ''}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="New Delhi, India"
            />
            <Input
              label="Email"
              value={formData.email || ''}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="contact@prashantroy.arch"
            />
            <Input
              label="Phone Number"
              value={formData.phone || ''}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98765 43210"
            />
            <Input
              label="Office Hours (Optional)"
              value={formData.officeHours || ''}
              onChange={(e) => setFormData({ ...formData, officeHours: e.target.value })}
              placeholder="Mon-Fri, 10 AM - 6 PM IST"
            />
          </div>
        </div>

        {/* ============================== */}
        {/* 3. SOCIAL LINKS                */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">3. Social Links</h2>
          <p className="text-[10px] text-neutral-500 font-mono">Toggle visibility for each link independently. Empty URLs are automatically hidden.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SocialToggle label="LinkedIn" urlField="socialLinkedin" showField="showLinkedin" />
            <SocialToggle label="Instagram" urlField="socialInstagram" showField="showInstagram" />
            <SocialToggle label="Behance" urlField="socialBehance" showField="showBehance" />
            <SocialToggle label="Facebook" urlField="socialFacebook" showField="showFacebook" />
            <SocialToggle label="X / Twitter" urlField="socialTwitter" showField="showTwitter" />
            <SocialToggle label="YouTube" urlField="socialYoutube" showField="showYoutube" />
          </div>
        </div>

        {/* ============================== */}
        {/* 4. CONTACT FORM                */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">4. Contact Form</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Form Title (Optional)"
              value={formData.formTitle || ''}
              onChange={(e) => setFormData({ ...formData, formTitle: e.target.value })}
              placeholder="Leave empty to hide title"
            />
            <Input
              label="Submit Button Text"
              value={formData.formButtonText || ''}
              onChange={(e) => setFormData({ ...formData, formButtonText: e.target.value })}
              placeholder="Submit Project Brief"
            />
          </div>

          {/* Project Categories CRUD */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-neutral-500 uppercase block">Project Categories (Dropdown Options)</span>
            {(formData.projectCategories || []).map((cat, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={cat}
                  onChange={(e) => updateCategory(idx, e.target.value)}
                  placeholder={`Category ${idx + 1}`}
                  className="flex-1 px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs font-sans text-neutral-200 focus:outline-none focus:border-amber-500/50"
                />
                <button type="button" onClick={() => moveCategory(idx, 'up')} disabled={idx === 0} className="p-1.5 text-neutral-500 hover:text-neutral-200 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed">
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button type="button" onClick={() => moveCategory(idx, 'down')} disabled={idx === (formData.projectCategories || []).length - 1} className="p-1.5 text-neutral-500 hover:text-neutral-200 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed">
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button type="button" onClick={() => deleteCategory(idx)} className="p-1.5 text-red-500/60 hover:text-red-400 cursor-pointer">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addCategory}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-800 border border-neutral-700 text-xs text-neutral-300 hover:bg-neutral-700 hover:text-amber-400 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Category</span>
            </button>
          </div>
        </div>

        {/* ============================== */}
        {/* 5. GOOGLE MAP                  */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">5. Google Map</h2>

          <TextArea
            label="Google Maps Embed URL"
            rows={3}
            value={formData.mapEmbedUrl || ''}
            onChange={(e) => setFormData({ ...formData, mapEmbedUrl: e.target.value })}
            placeholder="https://www.google.com/maps/embed?pb=..."
            helperText="Paste the iframe embed URL from Google Maps → Share → Embed a map."
          />

          {/* Map Preview */}
          {formData.mapEmbedUrl && (
            <div className="rounded-xl overflow-hidden border border-neutral-800 aspect-[21/9] bg-neutral-950">
              <iframe
                src={formData.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) contrast(1.1)' }}
                allowFullScreen=""
                loading="lazy"
                title="Map Preview"
              />
            </div>
          )}
        </div>

        {/* ============================== */}
        {/* 6. SEO                         */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">6. SEO</h2>

          <Input
            label="Meta Title"
            value={formData.metaTitle || ''}
            onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
            placeholder="Contact | Prashant Roy Architects & Urbanists"
          />

          <TextArea
            label="Meta Description"
            rows={2}
            value={formData.metaDescription || ''}
            onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
            placeholder="Get in touch with Prashant Roy Architects..."
            helperText="Recommended: 150-160 characters for optimal SEO."
          />
        </div>

        {/* ============================== */}
        {/* 7. SETTINGS                    */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">7. Visibility Settings</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <VisibilityToggle label="Contact Information Card" field="showContactCard" />
            <VisibilityToggle label="Contact Form" field="showContactForm" />
            <VisibilityToggle label="Google Map" field="showGoogleMap" />
            <VisibilityToggle label="Social Links" field="showSocialLinks" />
          </div>
        </div>

        {/* ============================== */}
        {/* 8. ACTIONS                     */}
        {/* ============================== */}
        <div className="pt-4 flex items-center justify-between border-t border-neutral-800">
          <a href="/contact" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-neutral-400 hover:text-amber-400 transition-colors">
            <Eye className="w-3.5 h-3.5" />
            <span>Preview Contact Page</span>
          </a>
          <Button type="submit" variant="primary" size="sm">
            <Save className="w-4 h-4" />
            <span>Save & Publish</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
