import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Badge } from '../../components/ui/Badge';
import { Plus, Edit3, Trash2, Eye, EyeOff, Cpu, Layers } from 'lucide-react';

export const AdminSkills = () => {
  const { skills, addSkill, updateSkill, deleteSkill, toggleSkillVisibility } = usePortfolio();
  const { addToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Software Proficiency',
    level: 'Expert',
    icon: 'Cpu'
  });

  const handleOpenAddModal = () => {
    setEditingSkill(null);
    setFormData({ name: '', category: 'Software Proficiency', level: 'Expert', icon: 'Cpu' });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (skill) => {
    setEditingSkill(skill);
    setFormData({ 
      name: skill.name, 
      category: skill.category, 
      level: skill.level,
      icon: skill.icon || 'Cpu'
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingSkill) {
        await updateSkill(editingSkill.id, formData);
        addToast(`Updated skill "${formData.name}"`, 'success');
      } else {
        await addSkill(formData);
        addToast(`Added skill "${formData.name}"`, 'success');
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error('Skill save error:', err);
      addToast(err.message || 'Failed to save skill.', 'error');
    }
  };

  const handleDelete = async () => {
    if (deletingId) {
      try {
        await deleteSkill(deletingId);
        addToast('Skill deleted', 'info');
        setDeletingId(null);
      } catch (err) {
        console.error('Skill delete error:', err);
        addToast(err.message || 'Failed to delete skill.', 'error');
      }
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold font-heading text-neutral-100">Skills & Technical Competencies</h1>
          <p className="text-xs text-neutral-400">Manage software proficiencies, BIM expertise, daylight analysis, and design icons.</p>
        </div>
        <Button variant="primary" size="sm" onClick={handleOpenAddModal}>
          <Plus className="w-4 h-4" />
          <span>Add Skill</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skills.map((skill) => (
          <div key={skill.id} className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-center text-amber-400 shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-100">{skill.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="amber">{skill.category}</Badge>
                  <span className="text-xs text-neutral-400 font-mono font-semibold">{skill.level}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  toggleSkillVisibility(skill.id);
                  addToast(`Toggled visibility for ${skill.name}`, 'info');
                }}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-amber-400 hover:bg-neutral-800 cursor-pointer"
              >
                {skill.isVisible ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-red-400" />}
              </button>
              <button
                onClick={() => handleOpenEditModal(skill)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-amber-400 hover:bg-neutral-800 cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDeletingId(skill.id)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-neutral-800 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Skill Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingSkill ? 'Edit Skill Competency' : 'Add New Skill'}>
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Skill Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Parametric Design (Grasshopper / Rhino)"
            required
          />

          <Select
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            options={[
              { value: 'Software Proficiency', label: 'Software Proficiency' },
              { value: 'Design Expertise', label: 'Design Expertise' },
              { value: 'Engineering & Craftsmanship', label: 'Engineering & Craftsmanship' },
              { value: 'Sustainability', label: 'Sustainability' }
            ]}
          />

          <Select
            label="Proficiency Level"
            value={formData.level}
            onChange={(e) => setFormData({ ...formData, level: e.target.value })}
            options={[
              { value: 'Expert', label: 'Expert' },
              { value: 'Advanced', label: 'Advanced' },
              { value: 'Intermediate', label: 'Intermediate' }
            ]}
          />

          <Input
            label="Icon Identifier"
            value={formData.icon}
            onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
            placeholder="e.g. Cpu, Layers, Ruler, FileText"
          />

          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Skill
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deletingId)}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDelete}
        title="Delete Skill"
        message="Are you sure you want to remove this skill competency?"
      />
    </div>
  );
};
