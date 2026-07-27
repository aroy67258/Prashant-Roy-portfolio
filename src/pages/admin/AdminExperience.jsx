import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { TextArea } from '../../components/ui/TextArea';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Badge } from '../../components/ui/Badge';
import { FileUpload } from '../../components/ui/FileUpload';
import { Plus, Edit3, Trash2, Eye, EyeOff, Building2 } from 'lucide-react';

export const AdminExperience = () => {
  const { experience, addExperience, updateExperience, deleteExperience, toggleExperienceVisibility } = usePortfolio();
  const { addToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState({
    role: '',
    firm: '',
    location: '',
    duration: '',
    highlights: '',
    companyLogo: ''
  });

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setFormData({ role: '', firm: '', location: '', duration: '', highlights: '', companyLogo: '' });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      role: item.role,
      firm: item.firm,
      location: item.location,
      duration: item.duration,
      highlights: item.highlights,
      companyLogo: item.companyLogo || ''
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await updateExperience(editingItem.id, formData);
        addToast(`Updated position "${formData.role}"`, 'success');
      } else {
        await addExperience(formData);
        addToast(`Added position "${formData.role}"`, 'success');
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error('Experience save error:', err);
      addToast(err.message || 'Failed to save experience position.', 'error');
    }
  };

  const handleDelete = async () => {
    if (deletingId) {
      try {
        await deleteExperience(deletingId);
        addToast('Experience position deleted', 'info');
        setDeletingId(null);
      } catch (err) {
        console.error('Experience delete error:', err);
        addToast(err.message || 'Failed to delete experience position.', 'error');
      }
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold font-heading text-neutral-100">Experience Manager</h1>
          <p className="text-xs text-neutral-400">Manage career positions, practice milestones, and firm logo uploads.</p>
        </div>
        <Button variant="primary" size="sm" onClick={handleOpenAddModal}>
          <Plus className="w-4 h-4" />
          <span>Add Position</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {experience.map((exp) => (
          <div key={exp.id} className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              {exp.companyLogo ? (
                <img src={exp.companyLogo} alt={exp.firm} className="w-12 h-12 rounded-xl object-cover border border-neutral-800 shrink-0" />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-center text-amber-400 shrink-0">
                  <Building2 className="w-6 h-6" />
                </div>
              )}
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-heading font-bold text-neutral-100 text-base">{exp.role}</h3>
                  <Badge variant="amber">{exp.duration}</Badge>
                </div>
                <p className="text-xs text-neutral-400 font-mono">{exp.firm} • {exp.location}</p>
                <p className="text-xs text-neutral-300 pt-1">{exp.highlights}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
              <button
                onClick={() => {
                  toggleExperienceVisibility(exp.id);
                  addToast(`Toggled visibility for ${exp.role}`, 'info');
                }}
                className="p-2 rounded-lg text-neutral-400 hover:text-amber-400 hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                {exp.isVisible ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-red-400" />}
              </button>
              <button
                onClick={() => handleOpenEditModal(exp)}
                className="p-2 rounded-lg text-neutral-400 hover:text-amber-400 hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDeletingId(exp.id)}
                className="p-2 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Experience Editor Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingItem ? 'Edit Career Position' : 'Add New Position'}>
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Role / Title"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            placeholder="e.g. Principal Architect"
            required
          />

          <Input
            label="Firm / Studio Name"
            value={formData.firm}
            onChange={(e) => setFormData({ ...formData, firm: e.target.value })}
            placeholder="e.g. Prashant Roy Studio"
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="e.g. New Delhi"
            />
            <Input
              label="Duration"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              placeholder="e.g. 2020 - Present"
            />
          </div>

          <FileUpload
            label="Firm / Studio Logo"
            value={formData.companyLogo}
            onChange={(url) => setFormData({ ...formData, companyLogo: url })}
            bucket="images"
            helperText="Upload company logo to Supabase Storage images bucket"
          />

          <TextArea
            label="Key Highlights & Accomplishments"
            value={formData.highlights}
            onChange={(e) => setFormData({ ...formData, highlights: e.target.value })}
            rows={4}
          />

          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Position
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deletingId)}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDelete}
        title="Delete Position"
        message="Are you sure you want to delete this career experience entry?"
      />
    </div>
  );
};
