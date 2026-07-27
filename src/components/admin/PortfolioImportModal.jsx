import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { FileUpload } from '../ui/FileUpload';
import { useToast } from '../../context/ToastContext';
import { extractPortfolioFromPdf } from '../../services/portfolioPdfImportEngine';
import { 
  FileText, 
  Compass, 
  Check, 
  X, 
  Edit3, 
  AlertTriangle, 
  Layers, 
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Award
} from 'lucide-react';

export const PortfolioImportModal = ({ isOpen, onClose, currentPortfolioState, onImportComplete }) => {
  const { addToast } = useToast();

  const [step, setStep] = useState('upload'); // 'upload' | 'extracting' | 'review'
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'about' | 'projects' | 'experience' | 'contact'
  const [pdfFile, setPdfFile] = useState(null);
  const [extractedData, setExtractedData] = useState(null);
  const [reviewedFields, setReviewedFields] = useState({});

  const handleClose = () => {
    setStep('upload');
    setActiveTab('profile');
    setPdfFile(null);
    setExtractedData(null);
    setReviewedFields({});
    onClose();
  };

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
      const data = await extractPortfolioFromPdf(fileObject);
      setExtractedData(data);

      // Initialize review fields state
      const initialMap = {};
      
      // Map Profile
      Object.keys(data.profile).forEach((k) => {
        initialMap[`profile.${k}`] = { status: 'accepted', value: data.profile[k] };
      });
      // Map Home
      Object.keys(data.home).forEach((k) => {
        initialMap[`home.${k}`] = { status: 'accepted', value: data.home[k] };
      });
      // Map About
      Object.keys(data.about).forEach((k) => {
        initialMap[`about.${k}`] = { status: 'accepted', value: data.about[k] };
      });

      setReviewedFields(initialMap);
      setStep('review');
      addToast('Full Studio Monograph Analyzed & Parsed!', 'success');
    } catch (err) {
      addToast('Failed to analyze Portfolio PDF', 'error');
      setStep('upload');
    }
  };

  const handleFieldStatus = (fieldKey, status, newValue = null) => {
    setReviewedFields((prev) => ({
      ...prev,
      [fieldKey]: {
        status,
        value: newValue !== null ? newValue : prev[fieldKey]?.value
      }
    }));
  };

  const getFieldValue = (fieldKey, fallback) => {
    const item = reviewedFields[fieldKey];
    if (!item || item.status === 'rejected') return fallback;
    return item.value;
  };

  const handleConfirmImport = (publishImmediately = false) => {
    if (!extractedData) return;

    // Assemble imported portfolio payload
    const payload = {
      profile: {
        ...currentPortfolioState.profile,
        name: getFieldValue('profile.name', currentPortfolioState.profile.name),
        title: getFieldValue('profile.title', currentPortfolioState.profile.title),
        bio: getFieldValue('profile.bio', currentPortfolioState.profile.bio),
        email: getFieldValue('profile.email', currentPortfolioState.profile.email),
        phone: getFieldValue('profile.phone', currentPortfolioState.profile.phone),
        location: getFieldValue('profile.location', currentPortfolioState.profile.location)
      },
      homeContent: {
        ...currentPortfolioState.homeContent,
        heroTagline: getFieldValue('home.heroTagline', currentPortfolioState.homeContent.heroTagline),
        heroHeadline: getFieldValue('home.heroHeadline', currentPortfolioState.homeContent.heroHeadline),
        heroSubheadline: getFieldValue('home.heroSubheadline', currentPortfolioState.homeContent.heroSubheadline)
      },
      portfolioPdf: {
        ...extractedData.portfolioPdf,
        isPublished: publishImmediately
      },
      projects: extractedData.projects,
      experience: extractedData.experience,
      skills: extractedData.skills,
      
      // Import session log meta
      importLog: {
        id: `imp-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        fileName: pdfFile?.name || 'Monograph_Presentation.pdf',
        updatedSectionsCount: 6,
        status: publishImmediately ? 'Published' : 'Draft'
      }
    };

    onImportComplete(payload, publishImmediately);
    addToast(
      publishImmediately
        ? 'Portfolio PDF Imported & Published to Live Website!'
        : 'Portfolio PDF Imported into Draft Mode (Requires Publish Confirmation)',
      'success'
    );
    handleClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="📄 Intelligent Studio Monograph PDF Importer"
      maxWidth="max-w-4xl"
    >
      {/* 1. PDF Upload Step */}
      {step === 'upload' && (
        <div className="space-y-6 py-4">
          <div className="p-4 bg-[#181818] border border-[#2E2E2E] rounded-xl text-xs text-[#B5B5B5] space-y-1">
            <p className="font-semibold text-[#F5F5F5] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C8A46B]" />
              AI-Assisted Architectural Portfolio Parser
            </p>
            <p>Upload Prashant Roy's master architectural monograph PDF. The engine will extract profile narrative, hero headlines, philosophy, project specs, floor plans, renders, and contact info into CMS draft mode.</p>
          </div>

          <FileUpload
            label="Upload Studio Monograph PDF (Max 100 MB)"
            accept="application/pdf"
            onChange={handlePdfUpload}
            helperText="Drag & drop studio portfolio monograph PDF or click to browse."
          />
        </div>
      )}

      {/* 2. Extraction Progress Step */}
      {step === 'extracting' && (
        <div className="py-20 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#C8A46B]/10 border border-[#C8A46B]/30 flex items-center justify-center text-[#C8A46B] animate-spin mx-auto">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-lg text-[#F5F5F5]">Analyzing Full Monograph PDF...</h3>
          <p className="text-xs font-mono text-[#8A8A8A]">Extracting studio bio, philosophy, projects, render galleries, and credentials.</p>
        </div>
      )}

      {/* 3. Review Step (Categorized Tabs) */}
      {step === 'review' && extractedData && (
        <div className="space-y-6 py-2">
          {/* Draft Mode Notice Banner */}
          <div className="p-3 bg-amber-950/30 border border-amber-800/60 rounded-xl flex items-center gap-3 text-xs text-amber-400 font-mono">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Safety Mode Active: Imported content is held in <strong>Draft Mode</strong> until you confirm Publish.</span>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-[#2E2E2E] gap-2 overflow-x-auto pb-1">
            {[
              { id: 'profile', label: '1. Profile & Home' },
              { id: 'about', label: '2. About & Philosophy' },
              { id: 'projects', label: `3. Projects (${extractedData.projects.length})` },
              { id: 'experience', label: `4. Experience & Skills (${extractedData.experience.length})` },
              { id: 'contact', label: '5. Contact Specs' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#C8A46B]/10 text-[#C8A46B] border border-[#C8A46B]/30 font-semibold'
                    : 'text-[#8A8A8A] hover:text-[#F5F5F5] hover:bg-[#181818]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Panels */}
          <div className="max-h-[380px] overflow-y-auto pr-2 space-y-4">
            {/* Tab 1: Profile & Home */}
            {activeTab === 'profile' && (
              <div className="space-y-4">
                {[
                  { key: 'profile.name', label: 'Architect Full Name' },
                  { key: 'profile.title', label: 'Professional Designation' },
                  { key: 'profile.tagline', label: 'Studio Tagline' },
                  { key: 'home.heroHeadline', label: 'Hero Headline' },
                  { key: 'home.heroSubheadline', label: 'Hero Subheadline' }
                ].map(({ key, label }) => {
                  const item = reviewedFields[key];
                  const isAccepted = item?.status === 'accepted';
                  const isRejected = item?.status === 'rejected';

                  return (
                    <div key={key} className="p-3 bg-[#181818] border border-[#2E2E2E] rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#B5B5B5] uppercase font-sans tracking-wider">{label}</span>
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
              </div>
            )}

            {/* Tab 2: About & Philosophy */}
            {activeTab === 'about' && (
              <div className="space-y-4">
                {[
                  { key: 'profile.bio', label: 'Architect Biography' },
                  { key: 'about.content', label: 'Studio History & Scope' },
                  { key: 'about.philosophy', label: 'Design Philosophy Statement' },
                  { key: 'about.mission', label: 'Studio Mission' },
                  { key: 'about.vision', label: 'Long-term Vision' }
                ].map(({ key, label }) => {
                  const item = reviewedFields[key];
                  const isAccepted = item?.status === 'accepted';
                  const isRejected = item?.status === 'rejected';

                  return (
                    <div key={key} className="p-3 bg-[#181818] border border-[#2E2E2E] rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#B5B5B5] uppercase font-sans tracking-wider">{label}</span>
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
                        <TextArea
                          rows={3}
                          value={item?.value || ''}
                          onChange={(e) => handleFieldStatus(key, 'edited', e.target.value)}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tab 3: Extracted Projects */}
            {activeTab === 'projects' && (
              <div className="space-y-4">
                {extractedData.projects.map((proj, idx) => (
                  <div key={proj.id} className="p-4 bg-[#181818] border border-[#2E2E2E] rounded-xl space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-semibold text-[#F5F5F5] font-sans flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-[#C8A46B]" />
                        Project {idx + 1}: {proj.title}
                      </h4>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        {proj.category} • {proj.year}
                      </span>
                    </div>
                    <p className="text-xs text-[#8A8A8A] line-clamp-2">{proj.description}</p>
                    <div className="flex items-center gap-2">
                      <img src={proj.mainImage} alt={proj.title} className="w-12 h-12 object-cover rounded border border-[#2E2E2E]" />
                      <span className="text-[10px] font-mono text-[#8A8A8A]">Renderings & Drawings ready for Media Library</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 4: Experience & Skills */}
            {activeTab === 'experience' && (
              <div className="space-y-4">
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-[#C8A46B] uppercase">Extracted Career Timeline</h4>
                  {extractedData.experience.map((exp) => (
                    <div key={exp.id} className="p-3 bg-[#181818] border border-[#2E2E2E] rounded-xl">
                      <div className="flex justify-between text-xs font-semibold text-[#F5F5F5]">
                        <span>{exp.role} — {exp.firm}</span>
                        <span className="font-mono text-[#8A8A8A]">{exp.duration}</span>
                      </div>
                      <p className="text-xs text-[#8A8A8A] mt-1">{exp.highlights}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-3 border-t border-[#2E2E2E]">
                  <h4 className="text-xs font-mono text-[#C8A46B] uppercase">Recognitions & Awards</h4>
                  <ul className="list-disc list-inside text-xs text-[#8A8A8A] space-y-1">
                    {extractedData.awards.map((award, i) => (
                      <li key={i}>{award}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Tab 5: Contact Specs */}
            {activeTab === 'contact' && (
              <div className="space-y-4">
                {[
                  { key: 'profile.email', label: 'Studio Contact Email' },
                  { key: 'profile.phone', label: 'Office Phone' },
                  { key: 'profile.location', label: 'Studio Location' }
                ].map(({ key, label }) => {
                  const item = reviewedFields[key];
                  return (
                    <div key={key} className="p-3 bg-[#181818] border border-[#2E2E2E] rounded-xl space-y-2">
                      <span className="text-[11px] font-semibold text-[#B5B5B5] uppercase font-sans tracking-wider">{label}</span>
                      <Input
                        value={item?.value || ''}
                        onChange={(e) => handleFieldStatus(key, 'edited', e.target.value)}
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Action Footer */}
          <div className="pt-4 border-t border-[#2E2E2E] flex items-center justify-between">
            <Button variant="secondary" size="sm" onClick={handleClose}>
              Cancel
            </Button>

            <div className="flex items-center gap-3">
              <Button variant="secondary" size="sm" onClick={() => handleConfirmImport(false)}>
                Save as Draft
              </Button>
              <Button variant="primary" size="sm" onClick={() => handleConfirmImport(true)}>
                <CheckCircle2 className="w-4 h-4" />
                <span>Publish to Live Site</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};
