import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Select } from '../ui/Select';
import { Toggle } from '../ui/Toggle';
import { FileUpload } from '../ui/FileUpload';
import { useToast } from '../../context/ToastContext';
import { 
  Building2, 
  Image as ImageIcon, 
  Video, 
  FileText, 
  Ruler, 
  FileCheck, 
  Calendar, 
  Award, 
  Globe, 
  Settings, 
  Plus, 
  Trash2, 
  Save,
  CheckCircle2
} from 'lucide-react';

export const ProjectEditorModal = ({ isOpen, onClose, project, onSave }) => {
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');

  const initialForm = {
    title: '',
    subtitle: '',
    category: 'Residential',
    client: '',
    location: '',
    year: new Date().getFullYear().toString(),
    status: 'In Progress',
    siteArea: '',
    builtUpArea: '',
    budget: '',
    coverImage: '/hero/hero_arch_villa.png',
    heroVideoUrl: '',
    gallery: [
      { id: 'g-1', url: '/hero/hero_arch_villa.png', caption: 'Exterior Cantilever at Sunset' },
      { id: 'g-2', url: '/hero/hero_arch_interior.png', caption: 'Double-Height Living Space' }
    ],
    videos: [],
    projectBook: {
      pdfUrl: '',
      fileName: '',
      fileSize: '',
      version: '1.0',
      isDownloadable: true
    },
    drawings: {
      floorPlans: ['/hero/hero_arch_parametric.png'],
      elevations: [],
      sections: [],
      masterPlans: [],
      cadPreviewImage: '/hero/hero_arch_parametric.png'
    },
    details: {
      description: '',
      designConcept: '',
      materials: ['Board-Formed Concrete', 'Corten Steel', 'Low-E Glass'],
      challenges: '',
      sustainability: 'Passive solar orientation, greywater recycling',
      constructionNotes: ''
    },
    timeline: {
      startDate: '2024-01-15',
      completionDate: '2025-12-30',
      currentStatus: 'Structural Framing Complete'
    },
    awards: [],
    seo: {
      metaTitle: '',
      metaDescription: '',
      slug: '',
      ogImage: ''
    },
    settings: {
      isDraft: false,
      isPublished: true,
      isFeatured: false,
      isVisible: true
    }
  };

  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (project) {
      setFormData({
        ...initialForm,
        ...project,
        details: { ...initialForm.details, ...(project.details || {}) },
        timeline: { ...initialForm.timeline, ...(project.timeline || {}) },
        drawings: { ...initialForm.drawings, ...(project.drawings || {}) },
        projectBook: { ...initialForm.projectBook, ...(project.projectBook || {}) },
        seo: { ...initialForm.seo, ...(project.seo || {}) },
        settings: { ...initialForm.settings, ...(project.settings || {}) },
        mainImage: project.mainImage || project.coverImage || '/hero/hero_arch_villa.png'
      });
    } else {
      setFormData(initialForm);
    }
  }, [project, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title) {
      addToast('Project Title is required!', 'error');
      return;
    }

    const payload = {
      ...formData,
      mainImage: formData.coverImage || formData.mainImage,
      description: formData.details.description || formData.description || 'Bespoke architectural commission.'
    };

    onSave(payload);
    addToast(`Saved project specs for "${formData.title}"`, 'success');
    onClose();
  };

  // Gallery Helpers
  const addGalleryImage = (url) => {
    if (!url) return;
    setFormData((prev) => ({
      ...prev,
      gallery: [...prev.gallery, { id: `g-${Date.now()}`, url, caption: 'Extracted Render' }]
    }));
  };

  const removeGalleryImage = (id) => {
    setFormData((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((item) => item.id !== id)
    }));
  };

  // Video Helpers
  const addVideoEmbed = () => {
    setFormData((prev) => ({
      ...prev,
      videos: [...prev.videos, { id: `v-${Date.now()}`, type: 'youtube', url: '', title: 'Cinematic Architectural Flythrough' }]
    }));
  };

  const removeVideo = (id) => {
    setFormData((prev) => ({
      ...prev,
      videos: prev.videos.filter((item) => item.id !== id)
    }));
  };

  // Award Helpers
  const addAward = () => {
    setFormData((prev) => ({
      ...prev,
      awards: [...prev.awards, { id: `a-${Date.now()}`, name: 'Design Excellence Award', year: '2025', certificateUrl: '' }]
    }));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={project ? `Architect Editor: ${project.title}` : '📐 Create Complete Architectural Commission'}
      maxWidth="max-w-5xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6 py-2">
        {/* 10-Tab Navigation Header */}
        <div className="flex border-b border-[#2E2E2E] gap-1 overflow-x-auto pb-1">
          {[
            { id: 'overview', label: '📌 Overview', icon: Building2 },
            { id: 'cover', label: '🖼 Cover Media', icon: ImageIcon },
            { id: 'gallery', label: `🖼 Gallery (${formData.gallery.length})`, icon: ImageIcon },
            { id: 'videos', label: `🎥 Videos (${formData.videos.length})`, icon: Video },
            { id: 'book', label: '📄 Project Book', icon: FileText },
            { id: 'drawings', label: '📐 Drawings & CAD', icon: Ruler },
            { id: 'details', label: '📝 Details & Spec', icon: FileCheck },
            { id: 'timeline', label: '📅 Timeline', icon: Calendar },
            { id: 'awards', label: `🏆 Awards (${formData.awards.length})`, icon: Award },
            { id: 'seo', label: '🔍 SEO & Settings', icon: Globe }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === tab.id
                  ? 'bg-[#C8A46B]/10 text-[#C8A46B] border border-[#C8A46B]/30 font-semibold'
                  : 'text-[#8A8A8A] hover:text-[#F5F5F5] hover:bg-[#181818]'
              }`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <Input
              label="Project Title *"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Saraswati Riverfront Pavilion"
            />
            <Input
              label="Subtitle / Design Tagline"
              value={formData.subtitle}
              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
              placeholder="e.g. Tensile Shading & Stepped Ghat Masterplan"
            />
            <div className="grid grid-cols-3 gap-4">
              <Select
                label="Category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                options={[
                  { label: 'Residential', value: 'Residential' },
                  { label: 'Commercial', value: 'Commercial' },
                  { label: 'Civic & Urban', value: 'Civic & Urban' },
                  { label: 'Interior', value: 'Interior' }
                ]}
              />
              <Input
                label="Client Name"
                value={formData.client}
                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
              />
              <Input
                label="Year"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <Input
                label="Location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
              <Select
                label="Status"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                options={[
                  { label: 'In Progress', value: 'In Progress' },
                  { label: 'Under Construction', value: 'Under Construction' },
                  { label: 'Completed', value: 'Completed' },
                  { label: 'Design Proposal', value: 'Design Proposal' }
                ]}
              />
              <Input
                label="Estimated Budget"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                placeholder="e.g. $2.5M"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Site Area"
                value={formData.siteArea}
                onChange={(e) => setFormData({ ...formData, siteArea: e.target.value })}
                placeholder="e.g. 4,500 sq.m"
              />
              <Input
                label="Built-Up Area"
                value={formData.builtUpArea}
                onChange={(e) => setFormData({ ...formData, builtUpArea: e.target.value })}
                placeholder="e.g. 12,000 sq.ft"
              />
            </div>
          </div>
        )}

        {/* Tab 2: Cover Media */}
        {activeTab === 'cover' && (
          <div className="space-y-4">
            <FileUpload
              label="Primary Cover Showcase Image"
              value={formData.coverImage}
              onChange={(url) => setFormData({ ...formData, coverImage: url, mainImage: url })}
              helperText="Main high-res render hero image displayed across portfolio grids."
            />
            <Input
              label="Hero Background Video URL (MP4 / WebM)"
              value={formData.heroVideoUrl}
              onChange={(e) => setFormData({ ...formData, heroVideoUrl: e.target.value })}
              placeholder="https://assets.mixkit.co/videos/...mp4"
            />
          </div>
        )}

        {/* Tab 3: Gallery */}
        {activeTab === 'gallery' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-mono text-[#C8A46B] uppercase">Unlimited Render Gallery</h4>
              <FileUpload
                label=""
                onChange={(url) => addGalleryImage(url)}
                className="p-3 border-dashed text-xs"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {formData.gallery.map((img) => (
                <div key={img.id} className="relative group border border-[#2E2E2E] rounded-xl overflow-hidden bg-[#181818]">
                  <img src={img.url} alt={img.caption} className="w-full h-32 object-cover" />
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(img.id)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Videos */}
        {activeTab === 'videos' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-mono text-[#C8A46B] uppercase">Architectural Flythrough Videos</h4>
              <Button type="button" variant="secondary" size="xs" onClick={addVideoEmbed}>
                <Plus className="w-3.5 h-3.5" /> Add Video Embed
              </Button>
            </div>
            {formData.videos.map((v) => (
              <div key={v.id} className="p-3 bg-[#181818] border border-[#2E2E2E] rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <Input
                    label="Video Title"
                    value={v.title}
                    onChange={(e) => {
                      const newV = formData.videos.map((item) => (item.id === v.id ? { ...item, title: e.target.value } : item));
                      setFormData({ ...formData, videos: newV });
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => removeVideo(v.id)}
                    className="p-1.5 text-red-400 hover:text-red-300 cursor-pointer ml-3 mt-4"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <Input
                  label="Video Embed URL (YouTube, Vimeo, MP4)"
                  value={v.url}
                  onChange={(e) => {
                    const newV = formData.videos.map((item) => (item.id === v.id ? { ...item, url: e.target.value } : item));
                    setFormData({ ...formData, videos: newV });
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {/* Tab 5: Project Book */}
        {activeTab === 'book' && (
          <div className="space-y-4">
            <FileUpload
              label="Project Presentation PDF Book"
              accept="application/pdf"
              value={formData.projectBook.pdfUrl}
              onChange={(url) => setFormData({
                ...formData,
                projectBook: { ...formData.projectBook, pdfUrl: url, fileName: 'Project_Presentation.pdf' }
              })}
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Monograph Version"
                value={formData.projectBook.version}
                onChange={(e) => setFormData({
                  ...formData,
                  projectBook: { ...formData.projectBook, version: e.target.value }
                })}
              />
              <Toggle
                label="Allow Public PDF Download"
                checked={formData.projectBook.isDownloadable}
                onChange={(checked) => setFormData({
                  ...formData,
                  projectBook: { ...formData.projectBook, isDownloadable: checked }
                })}
              />
            </div>
          </div>
        )}

        {/* Tab 6: Drawings & CAD */}
        {activeTab === 'drawings' && (
          <div className="space-y-4">
            <FileUpload
              label="CAD Floor Plan & Section Drawings Preview"
              value={formData.drawings.cadPreviewImage}
              onChange={(url) => setFormData({
                ...formData,
                drawings: { ...formData.drawings, cadPreviewImage: url }
              })}
            />
          </div>
        )}

        {/* Tab 7: Details & Spec */}
        {activeTab === 'details' && (
          <div className="space-y-4">
            <TextArea
              label="Comprehensive Project Description"
              rows={4}
              value={formData.details.description || formData.description}
              onChange={(e) => setFormData({
                ...formData,
                description: e.target.value,
                details: { ...formData.details, description: e.target.value }
              })}
            />
            <TextArea
              label="Design Concept & Climate Passive Strategy"
              rows={3}
              value={formData.details.designConcept}
              onChange={(e) => setFormData({
                ...formData,
                details: { ...formData.details, designConcept: e.target.value }
              })}
            />
            <TextArea
              label="Sustainability & Low-Carbon Features"
              rows={2}
              value={formData.details.sustainability}
              onChange={(e) => setFormData({
                ...formData,
                details: { ...formData.details, sustainability: e.target.value }
              })}
            />
          </div>
        )}

        {/* Tab 8: Timeline */}
        {activeTab === 'timeline' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Construction Start Date"
                type="date"
                value={formData.timeline.startDate}
                onChange={(e) => setFormData({
                  ...formData,
                  timeline: { ...formData.timeline, startDate: e.target.value }
                })}
              />
              <Input
                label="Target Completion Date"
                type="date"
                value={formData.timeline.completionDate}
                onChange={(e) => setFormData({
                  ...formData,
                  timeline: { ...formData.timeline, completionDate: e.target.value }
                })}
              />
            </div>
            <Input
              label="Current Milestone Status"
              value={formData.timeline.currentStatus}
              onChange={(e) => setFormData({
                ...formData,
                timeline: { ...formData.timeline, currentStatus: e.target.value }
              })}
            />
          </div>
        )}

        {/* Tab 9: Awards */}
        {activeTab === 'awards' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-mono text-[#C8A46B] uppercase">Project Awards & Recognition</h4>
              <Button type="button" variant="secondary" size="xs" onClick={addAward}>
                <Plus className="w-3.5 h-3.5" /> Add Award
              </Button>
            </div>
            {formData.awards.map((aw) => (
              <div key={aw.id} className="p-3 bg-[#181818] border border-[#2E2E2E] rounded-xl grid grid-cols-3 gap-3">
                <Input
                  label="Award Title"
                  value={aw.name}
                  onChange={(e) => {
                    const newA = formData.awards.map((item) => (item.id === aw.id ? { ...item, name: e.target.value } : item));
                    setFormData({ ...formData, awards: newA });
                  }}
                />
                <Input
                  label="Year"
                  value={aw.year}
                  onChange={(e) => {
                    const newA = formData.awards.map((item) => (item.id === aw.id ? { ...item, year: e.target.value } : item));
                    setFormData({ ...formData, awards: newA });
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {/* Tab 10: SEO & Settings */}
        {activeTab === 'seo' && (
          <div className="space-y-4">
            <Input
              label="URL Slug"
              value={formData.seo.slug || formData.title.toLowerCase().replace(/\s+/g, '-')}
              onChange={(e) => setFormData({
                ...formData,
                seo: { ...formData.seo, slug: e.target.value }
              })}
            />
            <Input
              label="SEO Meta Title"
              value={formData.seo.metaTitle || `${formData.title} | Prashant Roy Architect`}
              onChange={(e) => setFormData({
                ...formData,
                seo: { ...formData.seo, metaTitle: e.target.value }
              })}
            />
            <TextArea
              label="SEO Meta Description"
              rows={2}
              value={formData.seo.metaDescription || formData.description}
              onChange={(e) => setFormData({
                ...formData,
                seo: { ...formData.seo, metaDescription: e.target.value }
              })}
            />
            <div className="space-y-2 pt-3 border-t border-[#2E2E2E]">
              <Toggle
                label="Featured Showcase"
                checked={formData.isFeatured}
                onChange={(checked) => setFormData({ ...formData, isFeatured: checked })}
              />
              <Toggle
                label="Public Website Visibility"
                checked={formData.isVisible}
                onChange={(checked) => setFormData({ ...formData, isVisible: checked })}
              />
            </div>
          </div>
        )}

        {/* Modal Bottom Actions Footer */}
        <div className="pt-4 border-t border-[#2E2E2E] flex items-center justify-between">
          <Button type="button" variant="secondary" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            <CheckCircle2 className="w-4 h-4" />
            <span>Save Complete Project</span>
          </Button>
        </div>
      </form>
    </Modal>
  );
};
