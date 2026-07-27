import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { TextArea } from '../../components/ui/TextArea';
import { FileUpload } from '../../components/ui/FileUpload';
import { Save, Eye } from 'lucide-react';

export const AdminAbout = () => {
  const { aboutPage, setAboutPage } = usePortfolio();
  const { addToast } = useToast();
  const [formData, setFormData] = useState({ ...aboutPage });

  useEffect(() => {
    setFormData({ ...aboutPage });
  }, [aboutPage]);

  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await setAboutPage(formData);
      addToast('About page content saved & published!', 'success');
    } catch (err) {
      console.error('About page save error:', err);
      addToast(err.message || 'Failed to save About page.', 'error');
    } finally {
      setIsSaving(false);
    }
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

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold font-heading text-neutral-100">About Page CMS</h1>
        <p className="text-xs text-neutral-400">Manage every visible element on the public About page — header, content, image, profile card, contact info, and SEO.</p>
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
              placeholder="01 / PROFILE"
            />
            <Input
              label="Page Title"
              value={formData.pageTitle || ''}
              onChange={(e) => setFormData({ ...formData, pageTitle: e.target.value })}
              placeholder="About Prashant Roy"
            />
          </div>
        </div>

        {/* ============================== */}
        {/* 2. ABOUT CONTENT               */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">2. About Content</h2>

          <Input
            label="Main Heading"
            value={formData.mainHeading || ''}
            onChange={(e) => setFormData({ ...formData, mainHeading: e.target.value })}
            placeholder="Blending precision engineering, sustainable systems, and human-centric design."
          />

          <TextArea
            label="Paragraph 1"
            rows={4}
            value={formData.paragraph1 || ''}
            onChange={(e) => setFormData({ ...formData, paragraph1: e.target.value })}
            placeholder="Main biography paragraph..."
          />

          <TextArea
            label="Paragraph 2"
            rows={4}
            value={formData.paragraph2 || ''}
            onChange={(e) => setFormData({ ...formData, paragraph2: e.target.value })}
            placeholder="Design philosophy and methodology..."
          />

          <TextArea
            label="Paragraph 3 (Optional)"
            rows={3}
            value={formData.paragraph3 || ''}
            onChange={(e) => setFormData({ ...formData, paragraph3: e.target.value })}
            placeholder="Additional content (leave empty to hide)"
            helperText="Leave empty to hide this paragraph on the website."
          />
        </div>

        {/* ============================== */}
        {/* 3. ABOUT IMAGE                 */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">3. About Image</h2>

          <FileUpload
            label="Profile Portrait Image"
            value={formData.aboutImage || ''}
            onChange={(url) => setFormData({ ...formData, aboutImage: url })}
            helperText="Drag & drop or upload the main portrait image displayed on the About page."
          />
        </div>

        {/* ============================== */}
        {/* 4. PROFILE CARD                */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">4. Profile Card</h2>
          <p className="text-[10px] text-neutral-500 font-mono">Text displayed below the portrait image inside the profile card.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Card Name"
              value={formData.cardName || ''}
              onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
              placeholder="Prashant Roy"
            />
            <Input
              label="Card Designation"
              value={formData.cardDesignation || ''}
              onChange={(e) => setFormData({ ...formData, cardDesignation: e.target.value })}
              placeholder="Principal Architect & Urbanist"
            />
          </div>
        </div>

        {/* ============================== */}
        {/* 5. INFORMATION ROW             */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">5. Information Row</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Location"
              value={formData.infoLocation || ''}
              onChange={(e) => setFormData({ ...formData, infoLocation: e.target.value })}
              placeholder="New Delhi, India"
            />
            <Input
              label="Email"
              value={formData.infoEmail || ''}
              onChange={(e) => setFormData({ ...formData, infoEmail: e.target.value })}
              placeholder="contact@prashantroy.arch"
            />
            <Input
              label="Designation"
              value={formData.infoDesignation || ''}
              onChange={(e) => setFormData({ ...formData, infoDesignation: e.target.value })}
              placeholder="Principal Architect & Urbanist"
            />
            <Input
              label="Phone (Optional)"
              value={formData.infoPhone || ''}
              onChange={(e) => setFormData({ ...formData, infoPhone: e.target.value })}
              placeholder="+91 98765 43210"
            />
            <Input
              label="Website (Optional)"
              value={formData.infoWebsite || ''}
              onChange={(e) => setFormData({ ...formData, infoWebsite: e.target.value })}
              placeholder="https://prashantroy.arch"
            />
          </div>
        </div>

        {/* ============================== */}
        {/* 6. SETTINGS                    */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">6. Visibility Settings</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <VisibilityToggle label="About Image" field="showAboutImage" />
            <VisibilityToggle label="Profile Card" field="showProfileCard" />
            <VisibilityToggle label="Contact Information" field="showContactInfo" />
          </div>
        </div>

        {/* ============================== */}
        {/* 7. SEO                         */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">7. SEO</h2>

          <Input
            label="Meta Title"
            value={formData.metaTitle || ''}
            onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
            placeholder="About Prashant Roy | Principal Architect & Urbanist"
          />

          <TextArea
            label="Meta Description"
            rows={2}
            value={formData.metaDescription || ''}
            onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
            placeholder="Learn about Prashant Roy — Principal Architect, Urban Designer..."
            helperText="Recommended: 150-160 characters for optimal SEO."
          />
        </div>

        {/* ============================== */}
        {/* 8. SAVE                        */}
        {/* ============================== */}
        <div className="pt-4 flex items-center justify-between border-t border-neutral-800">
          <a href="/about" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-neutral-400 hover:text-amber-400 transition-colors">
            <Eye className="w-3.5 h-3.5" />
            <span>Preview About Page</span>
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
