import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { TextArea } from '../../components/ui/TextArea';
import { FileUpload } from '../../components/ui/FileUpload';
import { Save, User, Camera, Mail, MapPin, Share2 } from 'lucide-react';

export const AdminProfile = () => {
  const { profile, setProfile } = usePortfolio();
  const { addToast } = useToast();
  const [formData, setFormData] = useState({ ...profile });

  useEffect(() => {
    setFormData({ ...profile });
  }, [profile]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await setProfile(formData);
      addToast('Profile & Branding settings saved successfully to Supabase!', 'success');
    } catch (err) {
      console.error('[AdminProfile Save Error]', err);
      addToast(err.message || 'Failed to save profile settings.', 'error');
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold font-heading text-neutral-100">Profile & Branding CMS Module</h1>
        <p className="text-xs text-neutral-400">Manage hero photo, studio imagery, architect bio, contact details, and social channels.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-neutral-900 border border-neutral-800 p-6 sm:p-8 rounded-2xl space-y-8 shadow-soft">
        {/* 1. Profile & Branding Imagery */}
        <div className="space-y-4">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider flex items-center gap-2">
            <Camera className="w-4 h-4" />
            <span>1. Profile & Studio Imagery</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FileUpload
              label="Profile Photo (Hero / Showcase Image)"
              value={formData.heroImage || '/hero/hero_arch_villa.png'}
              onChange={(url) => setFormData({ ...formData, heroImage: url })}
              helperText="Main portrait or hero showcase image displayed on homepage and preview blocks."
            />
            <FileUpload
              label="About Page Studio Image"
              value={formData.aboutImage || '/hero/hero_arch_interior.png'}
              onChange={(url) => setFormData({ ...formData, aboutImage: url })}
              helperText="Portrait or studio photo displayed on the dedicated /about page."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <FileUpload
              label="Secondary Studio Render Image"
              value={formData.secondaryImage || '/hero/hero_arch_pavilion.png'}
              onChange={(url) => setFormData({ ...formData, secondaryImage: url })}
            />
            <FileUpload
              label="Architect Signature Image (Optional PNG)"
              value={formData.signatureImage || ''}
              onChange={(url) => setFormData({ ...formData, signatureImage: url })}
              helperText="Transparent PNG signature asset displayed on monograph titles or footers."
            />
          </div>
        </div>

        {/* 2. Personal Details & Bio */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>2. Personal Details & Vision Narrative</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <Input
              label="Professional Title & Designation"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <Input
            label="Studio Tagline"
            value={formData.tagline || ''}
            onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
            placeholder="SPATIAL ELEGANCE meets URBAN HARMONY"
          />

          <TextArea
            label="Short Bio & Architect Vision Narrative"
            rows={5}
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            helperText="Public biography narrative displayed on /about page and footer highlights."
          />
        </div>

        {/* 3. Contact Details & Address */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>3. Contact & Studio Address Specs</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Contact Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <Input
              label="Phone Number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
            <Input
              label="Studio City / Location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          <TextArea
            label="Full Physical Studio Address"
            rows={2}
            value={formData.address || ''}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="Studio 402, Architectural Guild Towers, Barakhamba Road, New Delhi 110001"
          />
        </div>

        {/* 4. Social Links */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            <span>4. Social Media Channels</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="LinkedIn Profile URL"
              value={formData.social?.linkedin || ''}
              onChange={(e) =>
                setFormData({ ...formData, social: { ...formData.social, linkedin: e.target.value } })
              }
            />
            <Input
              label="Instagram Studio URL"
              value={formData.social?.instagram || ''}
              onChange={(e) =>
                setFormData({ ...formData, social: { ...formData.social, instagram: e.target.value } })
              }
            />
            <Input
              label="Behance Portfolio URL"
              value={formData.social?.behance || ''}
              onChange={(e) =>
                setFormData({ ...formData, social: { ...formData.social, behance: e.target.value } })
              }
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end border-t border-neutral-800">
          <Button type="submit" variant="primary" size="sm">
            <Save className="w-4 h-4" />
            <span>Save Profile & Branding</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
