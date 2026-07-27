import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { PdfImportModal } from '../../components/admin/PdfImportModal';
import { ProjectEditorModal } from '../../components/admin/ProjectEditorModal';
import { Badge } from '../../components/ui/Badge';
import { 
  Plus, 
  Eye, 
  EyeOff, 
  Trash2, 
  Edit3, 
  ArrowUp, 
  ArrowDown, 
  Search,
  FileText
} from 'lucide-react';

export const AdminProjects = () => {
  const { 
    projects, 
    addProject, 
    updateProject, 
    deleteProject, 
    toggleProjectVisibility, 
    reorderProjects 
  } = usePortfolio();

  const { addToast } = useToast();

  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [deletingId, setDeletingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleOpenAddModal = () => {
    setEditingProject(null);
    setIsEditorOpen(true);
  };

  const handleOpenEditModal = (proj) => {
    setEditingProject(proj);
    setIsEditorOpen(true);
  };

  const handleSaveProject = async (projectPayload) => {
    try {
      if (editingProject) {
        await updateProject(editingProject.id, projectPayload);
        addToast(`Updated project "${projectPayload.title}"`, 'success');
      } else {
        await addProject(projectPayload);
        addToast(`Created project "${projectPayload.title}"`, 'success');
      }
      setIsEditorOpen(false);
    } catch (err) {
      console.error('Project save error:', err);
      addToast(err.message || 'Failed to save project.', 'error');
    }
  };

  const handleProjectImportedFromPdf = async (projectPayload, mode, targetId) => {
    try {
      if (mode === 'update' && targetId) {
        await updateProject(targetId, projectPayload);
      } else {
        await addProject(projectPayload);
      }
      addToast('Project imported from PDF!', 'success');
    } catch (err) {
      console.error('PDF import project save error:', err);
      addToast(err.message || 'Failed to save imported project.', 'error');
    }
  };

  const handleDeleteConfirm = async () => {
    if (deletingId) {
      try {
        await deleteProject(deletingId);
        addToast('Project deleted successfully', 'info');
        setDeletingId(null);
      } catch (err) {
        console.error('Project delete error:', err);
        addToast(err.message || 'Failed to delete project.', 'error');
      }
    }
  };

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Module Title Bar & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold font-heading text-neutral-100">Architect Project Management System</h1>
          <p className="text-xs text-neutral-400">Manage 10-tab project specs, CAD drawings, video embeds, PDF project books, and timelines.</p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" onClick={() => setIsPdfModalOpen(true)}>
            <FileText className="w-4 h-4 text-amber-400" />
            <span>📄 Import Project PDF</span>
          </Button>

          <Button variant="primary" size="sm" onClick={handleOpenAddModal}>
            <Plus className="w-4 h-4" />
            <span>Add New Project</span>
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-md">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-neutral-500" />
          <Input
            placeholder="Search projects by title, category, location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Projects Grid / Table */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-neutral-950 font-mono text-[10px] text-neutral-400 uppercase border-b border-neutral-800">
              <tr>
                <th className="px-6 py-4">Order</th>
                <th className="px-6 py-4">Project Specifications</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Media Specs</th>
                <th className="px-6 py-4">Visibility</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800 text-xs font-sans">
              {filteredProjects.map((proj, idx) => (
                <tr key={proj.id} className="hover:bg-neutral-850/60 transition-colors">
                  {/* Ordering Controls */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => reorderProjects(proj.id, 'up')}
                        disabled={idx === 0}
                        className="p-1 rounded text-neutral-400 hover:text-amber-400 hover:bg-neutral-800 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => reorderProjects(proj.id, 'down')}
                        disabled={idx === filteredProjects.length - 1}
                        className="p-1 rounded text-neutral-400 hover:text-amber-400 hover:bg-neutral-800 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>

                  {/* Project Info */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={proj.mainImage || proj.coverImage}
                        alt={proj.title}
                        className="w-12 h-12 rounded-lg object-cover bg-neutral-950 border border-neutral-800"
                      />
                      <div>
                        <h4 className="font-semibold text-neutral-100 font-sans">{proj.title}</h4>
                        <p className="text-[10px] text-neutral-400 font-mono">
                          {proj.location} • {proj.year}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4 text-neutral-300">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-neutral-800 border border-neutral-700">
                      {proj.category}
                    </span>
                  </td>

                  {/* Media Specs */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1 text-[10px] font-mono text-neutral-400">
                      <span>🖼 Gallery: {proj.gallery?.length || 1} Renders</span>
                      <span>📄 Book PDF: {proj.attachedPdfUrl || proj.projectBook?.pdfUrl ? 'Attached' : 'None'}</span>
                    </div>
                  </td>

                  {/* Visibility */}
                  <td className="px-6 py-4">
                    <button
                      onClick={() => {
                        toggleProjectVisibility(proj.id);
                        addToast(`Toggled visibility for ${proj.title}`, 'info');
                      }}
                      className="inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {proj.isVisible ? (
                        <Badge variant="emerald" className="gap-1">
                          <Eye className="w-3 h-3" />
                          <span>Visible</span>
                        </Badge>
                      ) : (
                        <Badge variant="red" className="gap-1">
                          <EyeOff className="w-3 h-3" />
                          <span>Hidden</span>
                        </Badge>
                      )}
                    </button>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEditModal(proj)}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-amber-400 hover:bg-neutral-800 cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeletingId(proj.id)}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-neutral-800 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 10-Tab Architect Project Editor Modal */}
      <ProjectEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        project={editingProject}
        onSave={handleSaveProject}
      />

      {/* PDF Import Modal */}
      <PdfImportModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        existingProjects={projects}
        onProjectImported={handleProjectImportedFromPdf}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={Boolean(deletingId)}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Architectural Project"
        message="This action will permanently delete this project from local state. Proceed?"
      />
    </div>
  );
};
