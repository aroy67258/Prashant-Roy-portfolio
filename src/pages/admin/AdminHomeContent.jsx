import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { TextArea } from '../../components/ui/TextArea';
import { FileUpload } from '../../components/ui/FileUpload';
import { Save, Trash2, ArrowUp, ArrowDown, Plus, Image, Video, Eye } from 'lucide-react';

export const AdminHomeContent = () => {
  const { homeContent, setHomeContent, heroMedia, setHeroMedia } = usePortfolio();
  const { addToast } = useToast();
  const [formData, setFormData] = useState({ ...homeContent });
  const [mediaList, setMediaList] = useState([...heroMedia]);

  useEffect(() => {
    setFormData({ ...homeContent });
  }, [homeContent]);

  useEffect(() => {
    setMediaList([...heroMedia]);
  }, [heroMedia]);

  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await setHomeContent(formData);
      await setHeroMedia(mediaList);
      addToast('Home page content, Hero section & media saved successfully!', 'success');
    } catch (err) {
      console.error('Home content save error:', err);
      addToast(err.message || 'Failed to save home content.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const updateStat = (index, field, value) => {
    const newStats = [...formData.stats];
    newStats[index][field] = value;
    setFormData({ ...formData, stats: newStats });
  };

  // Hero Media CRUD helpers
  const addMediaItem = (type) => {
    const newItem = {
      id: `hm-${Date.now()}`,
      type,
      url: '',
      poster: '',
      title: '',
      subtitle: '',
      duration: type === 'video' ? 8 : 7
    };
    setMediaList([...mediaList, newItem]);
  };

  const updateMediaItem = (index, field, value) => {
    const updated = [...mediaList];
    updated[index] = { ...updated[index], [field]: value };
    setMediaList(updated);
  };

  const deleteMediaItem = (index) => {
    setMediaList(mediaList.filter((_, i) => i !== index));
  };

  const moveMedia = (index, direction) => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= mediaList.length) return;
    const arr = [...mediaList];
    const temp = arr[index];
    arr[index] = arr[targetIdx];
    arr[targetIdx] = temp;
    setMediaList(arr);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold font-heading text-neutral-100">Home Content & Hero Showcase CMS</h1>
        <p className="text-xs text-neutral-400">Configure hero backgrounds, text content, buttons, slideshow settings, About Preview narrative, and statistics.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-6">

        {/* ============================== */}
        {/* 1. HERO BACKGROUND MEDIA       */}
        {/* ============================== */}
        <div className="space-y-4">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">1. Hero Background Media</h2>
          <p className="text-[10px] text-neutral-500 font-mono">Upload background images and videos for the hero slideshow. Drag & drop supported. Reorder with arrows.</p>

          <div className="space-y-3">
            {mediaList.map((item, idx) => (
              <div key={item.id} className="p-4 bg-neutral-950 border border-neutral-800 rounded-xl space-y-3">
                {/* Header row with type badge, title, and actions */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded ${item.type === 'video' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
                      {item.type === 'video' ? '🎥 Video' : '🖼 Image'}
                    </span>
                    <span className="text-xs text-neutral-300 font-medium truncate">{item.title || `Slide ${idx + 1}`}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => moveMedia(idx, 'up')} disabled={idx === 0} className="p-1 text-neutral-500 hover:text-neutral-200 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed">
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => moveMedia(idx, 'down')} disabled={idx === mediaList.length - 1} className="p-1 text-neutral-500 hover:text-neutral-200 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed">
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => deleteMediaItem(idx)} className="p-1 text-red-500/60 hover:text-red-400 cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Media Upload + Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FileUpload
                    label={item.type === 'video' ? 'Video File' : 'Image File'}
                    value={item.url}
                    onChange={(url) => updateMediaItem(idx, 'url', url)}
                  />
                  {item.type === 'video' && (
                    <FileUpload
                      label="Poster / Fallback Image"
                      value={item.poster || ''}
                      onChange={(url) => updateMediaItem(idx, 'poster', url)}
                    />
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Input
                    label="Slide Title"
                    value={item.title}
                    onChange={(e) => updateMediaItem(idx, 'title', e.target.value)}
                    placeholder="Obsidian Cantilever Villa"
                  />
                  <Input
                    label="Slide Subtitle"
                    value={item.subtitle}
                    onChange={(e) => updateMediaItem(idx, 'subtitle', e.target.value)}
                    placeholder="Gurugram, NCR — 2024"
                  />
                  <Input
                    label="Duration (sec)"
                    type="number"
                    value={item.duration}
                    onChange={(e) => updateMediaItem(idx, 'duration', parseInt(e.target.value) || 7)}
                  />
                </div>

                {/* Preview Thumbnail */}
                {item.url && (
                  <div className="mt-2">
                    {item.type === 'video' ? (
                      <video src={item.url} muted className="w-full max-h-32 object-cover rounded-lg border border-neutral-800" />
                    ) : (
                      <img src={item.url} alt={item.title} className="w-full max-h-32 object-cover rounded-lg border border-neutral-800" />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Add Media Buttons */}
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => addMediaItem('image')} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-800 border border-neutral-700 text-xs text-neutral-300 hover:bg-neutral-700 hover:text-amber-400 transition-colors cursor-pointer">
              <Image className="w-3.5 h-3.5" />
              <span>Add Image</span>
            </button>
            <button type="button" onClick={() => addMediaItem('video')} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-800 border border-neutral-700 text-xs text-neutral-300 hover:bg-neutral-700 hover:text-blue-400 transition-colors cursor-pointer">
              <Video className="w-3.5 h-3.5" />
              <span>Add Video</span>
            </button>
          </div>
        </div>

        {/* ============================== */}
        {/* 2. HERO TEXT CONTENT            */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">2. Hero Text Content</h2>

          <Input
            label="Small Tagline"
            value={formData.heroSmallTagline || ''}
            onChange={(e) => setFormData({ ...formData, heroSmallTagline: e.target.value })}
            placeholder="ARCHITECT | URBAN DESIGNER | MASTER PLANNER | BIM SPECIALIST"
          />

          <Input
            label="Main Heading"
            value={formData.heroMainHeading || ''}
            onChange={(e) => setFormData({ ...formData, heroMainHeading: e.target.value })}
            placeholder="Prashant Roy"
          />

          <TextArea
            label="Hero Description"
            rows={2}
            value={formData.heroDescription || ''}
            onChange={(e) => setFormData({ ...formData, heroDescription: e.target.value })}
            placeholder="Designing places that connect people, nature, and the future."
          />
        </div>

        {/* ============================== */}
        {/* 3. HERO BUTTONS                */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">3. Hero Buttons</h2>

          {/* Button 1 */}
          <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 space-y-2">
            <span className="text-[10px] font-mono text-neutral-500 uppercase">Button 1 (White — Primary)</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Button Text"
                value={formData.heroButton1Text || ''}
                onChange={(e) => setFormData({ ...formData, heroButton1Text: e.target.value })}
                placeholder="View Projects"
              />
              <Input
                label="Link / Path"
                value={formData.heroButton1Link || ''}
                onChange={(e) => setFormData({ ...formData, heroButton1Link: e.target.value })}
                placeholder="/projects"
              />
            </div>
          </div>

          {/* Button 2 */}
          <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 space-y-2">
            <span className="text-[10px] font-mono text-neutral-500 uppercase">Button 2 (Outline — Secondary)</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Button Text"
                value={formData.heroButton2Text || ''}
                onChange={(e) => setFormData({ ...formData, heroButton2Text: e.target.value })}
                placeholder="Download Resume"
              />
              <Input
                label="Link / URL (Leave empty for Resume PDF)"
                value={formData.heroButton2Link || ''}
                onChange={(e) => setFormData({ ...formData, heroButton2Link: e.target.value })}
                placeholder="https://... or leave empty for auto Resume PDF"
              />
            </div>
          </div>

          {/* Button 3 */}
          <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 space-y-2">
            <span className="text-[10px] font-mono text-neutral-500 uppercase">Button 3 (Gold — Accent)</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Button Text"
                value={formData.heroButton3Text || ''}
                onChange={(e) => setFormData({ ...formData, heroButton3Text: e.target.value })}
                placeholder="Contact Me"
              />
              <Input
                label="Link / Path"
                value={formData.heroButton3Link || ''}
                onChange={(e) => setFormData({ ...formData, heroButton3Link: e.target.value })}
                placeholder="/contact"
              />
            </div>
          </div>
        </div>

        {/* ============================== */}
        {/* 4. HERO SETTINGS               */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">4. Hero Settings</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-sans font-medium text-neutral-300 uppercase tracking-wider block">Overlay Opacity ({formData.heroOverlayOpacity || 55}%)</label>
              <input
                type="range"
                min="0"
                max="100"
                value={formData.heroOverlayOpacity || 55}
                onChange={(e) => setFormData({ ...formData, heroOverlayOpacity: parseInt(e.target.value) })}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-neutral-600 font-mono">
                <span>0% (No Overlay)</span>
                <span>100% (Full Dark)</span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-sans font-medium text-neutral-300 uppercase tracking-wider block">Hero Height ({formData.heroHeight || 100}vh)</label>
              <input
                type="range"
                min="60"
                max="100"
                value={formData.heroHeight || 100}
                onChange={(e) => setFormData({ ...formData, heroHeight: parseInt(e.target.value) })}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-neutral-600 font-mono">
                <span>60vh (Short)</span>
                <span>100vh (Fullscreen)</span>
              </div>
            </div>

            <Input
              label="Slide Duration (seconds)"
              type="number"
              value={formData.heroSlideDuration || 7}
              onChange={(e) => setFormData({ ...formData, heroSlideDuration: parseInt(e.target.value) || 7 })}
            />

            <Input
              label="Transition Speed (seconds)"
              type="number"
              step="0.1"
              value={formData.heroTransitionSpeed || 1.2}
              onChange={(e) => setFormData({ ...formData, heroTransitionSpeed: parseFloat(e.target.value) || 1.2 })}
            />

            <div className="space-y-1">
              <label className="text-[11px] font-sans font-medium text-neutral-300 uppercase tracking-wider block">Auto Slide</label>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, heroAutoSlide: !formData.heroAutoSlide })}
                className={`w-full px-4 py-3 rounded-xl text-xs font-sans font-medium border transition-colors cursor-pointer ${
                  formData.heroAutoSlide !== false
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                    : 'bg-neutral-800 border-neutral-700 text-neutral-500'
                }`}
              >
                {formData.heroAutoSlide !== false ? '✓ Auto Slide ON' : '✕ Auto Slide OFF'}
              </button>
            </div>
          </div>
        </div>

        {/* ============================== */}
        {/* 5. ABOUT PREVIEW SECTION       */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">5. About Preview Section (Home Page)</h2>
          <Input
            label="Section Tagline Marker"
            value={formData.aboutPreviewTagline || ''}
            onChange={(e) => setFormData({ ...formData, aboutPreviewTagline: e.target.value })}
            placeholder="01 / STUDIO PROFILE"
          />

          <Input
            label="Preview Headline"
            value={formData.aboutPreviewHeadline || ''}
            onChange={(e) => setFormData({ ...formData, aboutPreviewHeadline: e.target.value })}
            placeholder="Bridging technical rigor, environmental context, and spatial elegance."
          />

          <FileUpload
            label="About Preview Image"
            value={formData.aboutPreviewImage || '/hero/hero_arch_interior.png'}
            onChange={(url) => setFormData({ ...formData, aboutPreviewImage: url })}
            helperText="Drag & drop or upload profile showcase image for the Home page About Preview section."
          />

          <TextArea
            label="Paragraph 1 (Introduction)"
            rows={3}
            value={formData.aboutPreviewParagraph1 || ''}
            onChange={(e) => setFormData({ ...formData, aboutPreviewParagraph1: e.target.value })}
          />

          <TextArea
            label="Paragraph 2 (Philosophy & Detailing)"
            rows={3}
            value={formData.aboutPreviewParagraph2 || ''}
            onChange={(e) => setFormData({ ...formData, aboutPreviewParagraph2: e.target.value })}
          />
        </div>

        {/* ============================== */}
        {/* 6. KEY STATISTICS COUNTERS     */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">6. Key Statistics Counters</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {formData.stats.map((stat, idx) => (
              <div key={idx} className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 space-y-2">
                <Input
                  label={`Stat ${idx + 1} Label`}
                  value={stat.label}
                  onChange={(e) => updateStat(idx, 'label', e.target.value)}
                />
                <Input
                  label={`Stat ${idx + 1} Value`}
                  value={stat.value}
                  onChange={(e) => updateStat(idx, 'value', e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* ============================== */}
        {/* 7. DESIGN PHILOSOPHY QUOTE     */}
        {/* ============================== */}
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold font-heading text-amber-400 uppercase tracking-wider">7. Design Philosophy Quote</h2>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, philosophyVisible: !formData.philosophyVisible })}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-medium border transition-colors cursor-pointer ${
                formData.philosophyVisible !== false
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                  : 'bg-red-500/10 border-red-500/30 text-red-400'
              }`}
            >
              {formData.philosophyVisible !== false ? '✓ Visible on Website' : '✕ Hidden from Website'}
            </button>
          </div>

          <Input
            label="Section Label"
            value={formData.philosophyLabel || ''}
            onChange={(e) => setFormData({ ...formData, philosophyLabel: e.target.value })}
            placeholder="03 / DESIGN PHILOSOPHY"
          />

          <TextArea
            label="Quote Text"
            rows={4}
            value={formData.philosophyQuote || ''}
            onChange={(e) => setFormData({ ...formData, philosophyQuote: e.target.value })}
            placeholder='"Architecture must bridge the gap between technical rigor and environmental context..."'
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Quote Author"
              value={formData.philosophyAuthor || ''}
              onChange={(e) => setFormData({ ...formData, philosophyAuthor: e.target.value })}
              placeholder="Prashant Roy"
            />
            <Input
              label="Author Designation"
              value={formData.philosophyDesignation || ''}
              onChange={(e) => setFormData({ ...formData, philosophyDesignation: e.target.value })}
              placeholder="Principal Architect"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Button type="submit" variant="primary" size="sm">
            <Save className="w-4 h-4" />
            <span>Save Home Content & Hero</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
