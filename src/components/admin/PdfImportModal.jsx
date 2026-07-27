import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Select } from '../ui/Select';
import { FileUpload } from '../ui/FileUpload';
import { useToast } from '../../context/ToastContext';
import { extractProjectFromPdf } from '../../services/pdfImportEngine';
import { 
  FileText, 
  Compass, 
  Check, 
  X, 
  Edit3, 
  AlertTriangle, 
  Layers, 
  Image as ImageIcon,
  CheckCircle2
} from 'lucide-react';

export const PdfImportModal = ({ isOpen, onClose, existingProjects, onProjectImported }) => {
  const { addToast } = useToast();

  const [step, setStep] = useState('upload'); // 'upload' | 'extracting' | 'review' | 'conflict'
  const [pdfFile, setPdfFile] = useState(null);
  const [extractedData, setExtractedData] = useState(null);
  const [reviewedFields, setReviewedFields] = useState({});
  const [conflictProject, setConflictProject] = useState(null);

  // Reset modal state
  const handleClose = () => {
    setStep('upload');
    setPdfFile(null);
    setExtractedData(null);
    setReviewedFields({});
    setConflictProject(null);
    onClose();
  };

  // Handle PDF Upload & Start Extraction
  const handlePdfUpload = async (fileUrl, fileObject) => {
    if (!fileObject) return;
    if (fileObject.type !== 'application/pdf' && !fileObject.name.endsWith('.pdf')) {
      addToast('Only PDF documents are supported!', 'error');
      return;
    }

    if (fileObject.size > 100 * 1024 * 1024) {
      addToast('File size exceeds maximum 100 MB limit!', 'error');
      return;
    }

    setPdfFile(fileObject);
    setStep('extracting');

    try {
      const data = await extractProjectFromPdf(fileObject);
      setExtractedData(data);

      // Initialize all fields as accepted by default
      const initialReviewed = {};
      Object.keys(data).forEach((key) => {
        initialReviewed[key] = {
          status: 'accepted', // 'accepted' | 'edited' | 'rejected'
          value: data[key]
        };
      });
      setReviewedFields(initialReviewed);

      // Check for conflict against existing projects
      const match = existingProjects.find(
        (p) => p.title.toLowerCase().trim() === data.title.toLowerCase().trim()
      );

      if (match) {
        setConflictProject(match);
      }

      setStep('review');
      addToast('PDF Metadata & Renders Extracted Successfully!', 'success');
    } catch (err) {
      addToast('Failed to extract PDF data', 'error');
      setStep('upload');
    }
  };

  const handleFieldStatus = (key, status, newValue = null) => {
    setReviewedFields((prev) => ({
      ...prev,
      [key]: {
        status,
        value: newValue !== null ? newValue : prev[key]?.value
      }
    }));
  };

  const getFinalFieldValue = (key, defaultValue = '') => {
    const field = reviewedFields[key];
    if (!field || field.status === 'rejected') return defaultValue;
    return field.value;
  };

  const handleFinalSave = (mode = 'create') => {
    const finalTitle = getFinalFieldValue('title', 'Untitled Architectural Commission');
    const finalDescription = getFinalFieldValue('description', '');

    const newProjectPayload = {
      title: finalTitle,
      subtitle: getFinalFieldValue('subtitle', ''),
      category: getFinalFieldValue('category', 'Residential'),
      location: getFinalFieldValue('location', ''),
      year: getFinalFieldValue('year', new Date().getFullYear().toString()),
      client: getFinalFieldValue('client', ''),
      siteArea: getFinalFieldValue('siteArea', ''),
      builtUpArea: getFinalFieldValue('builtUpArea', ''),
      status: getFinalFieldValue('status', 'Completed'),
      description: finalDescription,
      designConcept: getFinalFieldValue('designConcept', ''),
      materials: getFinalFieldValue('materials', []),
      awards: getFinalFieldValue('awards', []),
      teamMembers: getFinalFieldValue('teamMembers', []),
      mainImage: getFinalFieldValue('coverImage', '/hero/hero_arch_cliff.png'),
      gallery: getFinalFieldValue('gallery', []),
      floorPlans: getFinalFieldValue('floorPlans', []),
      attachedPdfUrl: extractedData?.attachedPdfUrl || '',
      slug: extractedData?.slug || 'project-' + Date.now(),
      seoTitle: extractedData?.seoTitle || `${finalTitle} | Prashant Roy Architect`,
      seoDescription: extractedData?.seoDescription || finalDescription.slice(0, 160),
      isFeatured: true,
      isVisible: true
    };

    onProjectImported(newProjectPayload, mode, conflictProject?.id);
    addToast(
      mode === 'update'
        ? `Updated existing project "${finalTitle}"`
        : `Created new project "${finalTitle}" from PDF`,
      'success'
    );
    handleClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="📄 Import Project from PDF Portfolio"
      maxWidth="max-w-4xl"
    >
      {/* 1. PDF Upload Step */}
      {step === 'upload' && (
        <div className="space-y-6 py-4">
          <div className="p-4 bg-[#181818] border border-[#2E2E2E] rounded-xl text-xs text-[#B5B5B5] space-y-1">
            <p className="font-semibold text-[#F5F5F5]">Architectural Pitch Deck / Presentation Importer</p>
            <p>Upload a presentation PDF. Our extraction engine will automatically parse project specs, client details, floor plans, and embedded high-res renders.</p>
          </div>

          <FileUpload
            label="Upload Project Presentation PDF (Max 100 MB)"
            accept="application/pdf"
            onChange={handlePdfUpload}
            helperText="Drag & drop architectural monograph PDF or click to browse."
          />
        </div>
      )}

      {/* 2. Extraction Progress Step */}
      {step === 'extracting' && (
        <div className="py-20 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#C8A46B]/10 border border-[#C8A46B]/30 flex items-center justify-center text-[#C8A46B] animate-spin mx-auto">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-lg text-[#F5F5F5]">Extracting PDF Renders & Metadata...</h3>
          <p className="text-xs font-mono text-[#8A8A8A]">Parsing vector layers, client specs, materials, and CAD drawings.</p>
        </div>
      )}

      {/* 3. Review Step (Current vs Imported) */}
      {step === 'review' && extractedData && (
        <div className="space-y-6 py-2">
          {/* Conflict Alert Banner */}
          {conflictProject && (
            <div className="p-4 bg-amber-950/40 border border-amber-800/80 rounded-xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs text-amber-400">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <div>
                  <span className="font-semibold block">Similar Project Found</span>
                  <span>A project titled "{conflictProject.title}" already exists in the portfolio.</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button size="xs" variant="secondary" onClick={() => handleFinalSave('update')}>
                  Update Existing
                </Button>
                <Button size="xs" variant="primary" onClick={() => handleFinalSave('create')}>
                  Create as New
                </Button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between border-b border-[#2E2E2E] pb-3">
            <h3 className="text-xs font-mono text-[#C8A46B] uppercase tracking-wider">
              Review Extracted PDF Fields (Current → Imported)
            </h3>
            <span className="text-[10px] font-mono text-[#8A8A8A]">
              PDF Source: {extractedData.pdfFileName} ({extractedData.fileSizeMb})
            </span>
          </div>

          {/* Interactive Fields Mapping Grid */}
          <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">
            {[
              { key: 'title', label: 'Project Title' },
              { key: 'subtitle', label: 'Subtitle Narrative' },
              { key: 'category', label: 'Category' },
              { key: 'location', label: 'Location' },
              { key: 'year', label: 'Year' },
              { key: 'client', label: 'Client Name' },
              { key: 'siteArea', label: 'Site Area' },
              { key: 'builtUpArea', label: 'Built-up Area' },
              { key: 'status', label: 'Project Status' },
              { key: 'description', label: 'Description Narrative' },
              { key: 'designConcept', label: 'Design Concept & Climate Passive' }
            ].map(({ key, label }) => {
              const item = reviewedFields[key];
              const isAccepted = item?.status === 'accepted';
              const isRejected = item?.status === 'rejected';

              return (
                <div key={key} className="p-3 bg-[#181818] border border-[#2E2E2E] rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#B5B5B5] uppercase font-sans tracking-wider">
                      {label}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleFieldStatus(key, 'accepted')}
                        className={`p-1 rounded text-xs font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                          isAccepted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'text-[#8A8A8A] hover:text-[#F5F5F5]'
                        }`}
                      >
                        <Check className="w-3 h-3" /> Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => handleFieldStatus(key, 'rejected')}
                        className={`p-1 rounded text-xs font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                          isRejected ? 'bg-red-500/20 text-red-400 border border-red-500/40' : 'text-[#8A8A8A] hover:text-[#F5F5F5]'
                        }`}
                      >
                        <X className="w-3 h-3" /> Reject
                      </button>
                    </div>
                  </div>

                  {!isRejected && (
                    <Input
                      value={item?.value || ''}
                      onChange={(e) => handleFieldStatus(key, 'edited', e.target.value)}
                    />
                  )}
                </div>
              );
            })}

            {/* Extracted Render Gallery Preview */}
            <div className="p-3 bg-[#181818] border border-[#2E2E2E] rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#B5B5B5] uppercase font-sans tracking-wider flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-[#C8A46B]" />
                  <span>Extracted Renderings & CAD Drawings ({extractedData.gallery.length} Images)</span>
                </span>
                <span className="text-[10px] font-mono text-emerald-400">Auto-saved to Media Library</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {extractedData.gallery.map((imgUrl, i) => (
                  <img
                    key={i}
                    src={imgUrl}
                    alt={`Extracted ${i}`}
                    className="w-full h-24 object-cover rounded-lg border border-[#2E2E2E]"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Actions Bar */}
          <div className="pt-4 border-t border-[#2E2E2E] flex items-center justify-between">
            <Button variant="secondary" size="sm" onClick={handleClose}>
              Cancel
            </Button>

            <Button variant="primary" size="sm" onClick={() => handleFinalSave('create')}>
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm & Create Project</span>
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};
