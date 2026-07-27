import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { TextArea } from '../../components/ui/TextArea';
import { FileUpload } from '../../components/ui/FileUpload';
import { extractResumeFromPdf } from '../../services/resumePdfImportEngine';
import { uploadFileToStorage, isSupabaseConfigured } from '../../lib/supabase';
import { 
  FileText, 
  Download, 
  Sparkles, 
  Check, 
  X, 
  Compass, 
  CheckCircle2, 
  ShieldCheck,
  Building2,
  GraduationCap,
  Award
} from 'lucide-react';

export const AdminResume = () => {
  const { 
    resumePdf, 
    setResumePdf, 
    profile, 
    setProfile, 
    experience, 
    setExperience, 
    skills, 
    setSkills 
  } = usePortfolio();

  const { addToast } = useToast();

  const [pdfFile, setPdfFile] = useState(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [reviewedFields, setReviewedFields] = useState({});
  const [isPublished, setIsPublished] = useState(false);

  // Handle PDF Upload & Automatic Extraction
  const handlePdfUpload = async (fileUrl, fileObject) => {
    if (!fileObject) return;
    if (fileObject.type !== 'application/pdf' && !fileObject.name.endsWith('.pdf')) {
      addToast('Only PDF documents are supported!', 'error');
      return;
    }

    setPdfFile(fileObject);
    setIsExtracting(true);

    try {
      const uploadRes = await uploadFileToStorage(fileObject, 'resume-pdfs');
      if (!uploadRes || (!uploadRes.public_url && !uploadRes.publicUrl)) {
        throw new Error('Supabase Storage failed to return a valid file URL.');
      }

      const publicPdfUrl = uploadRes.public_url || uploadRes.publicUrl;
      const fileSizeStr = uploadRes.file_size || uploadRes.fileSize;

      const data = await extractResumeFromPdf(fileObject);
      data.pdfUrl = publicPdfUrl;
      data.fileSize = fileSizeStr;
      setExtractedData(data);

      // Map Profile fields
      const initialMap = {};
      Object.keys(data.profile).forEach((k) => {
        if (typeof data.profile[k] === 'string') {
          initialMap[`profile.${k}`] = { status: 'update', value: data.profile[k] };
        }
      });

      setReviewedFields(initialMap);
      setIsExtracting(false);
      addToast('Resume PDF uploaded to Supabase Storage & analyzed successfully!', 'success');
    } catch (err) {
      console.error('[AdminResume Upload Failure]', err);
      addToast(`Failed to upload Resume PDF to Supabase Storage: ${err.message}`, 'error');
      setIsExtracting(false);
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
    if (!item || item.status === 'skip') return fallback;
    return item.value;
  };

  const handleFinalSave = async (publishToLive = false) => {
    if (!extractedData) return;

    try {
      // 1. Update Resume PDF site-wide download URL automatically
      await setResumePdf({
        title: 'Prashant Roy Architect Resume 2025',
        pdfUrl: extractedData.pdfUrl,
        fileSize: extractedData.fileSize,
        updatedAt: extractedData.updatedAt
      });

      // 2. Update Profile & Contact Specs
      const updatedProfile = {
        ...profile,
        name: getFieldValue('profile.name', profile.name),
        title: getFieldValue('profile.title', profile.title),
        bio: getFieldValue('profile.bio', profile.bio),
        email: getFieldValue('profile.email', profile.email),
        phone: getFieldValue('profile.phone', profile.phone),
        location: getFieldValue('profile.location', profile.location)
      };
      await setProfile(updatedProfile);

      // 3. Automatically Create Experience entries if missing or update
      if (extractedData.experience && extractedData.experience.length > 0) {
        const mergedExp = experience.length === 0 
          ? extractedData.experience 
          : [...extractedData.experience, ...experience];
        await setExperience(mergedExp);
      }

      // 4. Automatically Create Skills entries if missing or update
      if (extractedData.skills && extractedData.skills.length > 0) {
        const mergedSkills = skills.length === 0 
          ? extractedData.skills 
          : [...extractedData.skills, ...skills];
        await setSkills(mergedSkills);
      }

      setIsPublished(publishToLive);
      addToast(
        publishToLive
          ? 'Resume Imported & Published to Live Website! Download link updated.'
          : 'Resume Imported into Draft Mode. Changes saved to Supabase.',
        'success'
      );
    } catch (err) {
      console.error('[AdminResume Save Failure]', err);
      addToast(`Failed to save resume data to Supabase: ${err.message}`, 'error');
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Module Title Header */}
      <div>
        <h1 className="text-xl font-bold font-heading text-neutral-100">Smart Resume Import System</h1>
        <p className="text-xs text-neutral-400">Upload a single Resume PDF to automatically update site-wide download links, extract architect profile specs, experience, and skills.</p>
      </div>

      {/* Upload Box Card */}
      <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-6">
        <div className="flex items-center justify-between p-4 bg-neutral-950 border border-neutral-800 rounded-xl">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-amber-400" />
            <div>
              <h4 className="text-xs font-semibold text-neutral-100 font-sans">Current Site-Wide Download Resume File</h4>
              <p className="text-[10px] text-neutral-400 font-mono">
                {resumePdf?.pdfUrl ? `Active Document (${resumePdf.fileSize || '2.4 MB'})` : 'No Resume Attached'}
              </p>
            </div>
          </div>
          {resumePdf?.pdfUrl && (
            <a href={resumePdf.pdfUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="sm">
                <Download className="w-3.5 h-3.5" />
                <span>Test Download</span>
              </Button>
            </a>
          )}
        </div>

        {/* Clean Drag & Drop PDF Dropzone */}
        <FileUpload
          label="Upload Resume PDF (Drag & Drop or Browse)"
          accept="application/pdf"
          onChange={handlePdfUpload}
          bucket="resume-pdfs"
          helperText="Upload CV / Resume PDF. The engine will extract profile, skills, experience, and update the website automatically."
        />
      </div>

      {/* Extraction Loader */}
      {isExtracting && (
        <div className="py-16 text-center space-y-4 bg-neutral-900 border border-neutral-800 rounded-2xl">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 animate-spin mx-auto">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-base text-neutral-100">Parsing Resume PDF...</h3>
          <p className="text-xs font-mono text-neutral-400">Extracting name, contact details, career timeline, education, and technical skills.</p>
        </div>
      )}

      {/* Interactive Import Review Screen (Current Value -> Imported Value) */}
      {extractedData && !isExtracting && (
        <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
            <div>
              <h2 className="text-sm font-semibold font-heading text-amber-400 uppercase flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Import Review: Current Value → Imported Value</span>
              </h2>
              <p className="text-xs text-neutral-400">Review extracted resume sections. Accept updates or edit before publishing.</p>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
              Draft Mode Active
            </span>
          </div>

          {/* 1. Profile & Contact Specs */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono text-amber-400 uppercase">1. Profile & Contact Details</h3>
            {[
              { key: 'profile.name', label: 'Architect Name', current: profile.name },
              { key: 'profile.title', label: 'Professional Title', current: profile.title },
              { key: 'profile.email', label: 'Email Address', current: profile.email },
              { key: 'profile.phone', label: 'Phone Number', current: profile.phone },
              { key: 'profile.location', label: 'Location', current: profile.location },
              { key: 'profile.bio', label: 'Professional Summary', current: profile.bio }
            ].map(({ key, label, current }) => {
              const item = reviewedFields[key];
              const isUpdate = item?.status === 'update';
              const isSkip = item?.status === 'skip';

              return (
                <div key={key} className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-neutral-300 uppercase font-sans tracking-wider">{label}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleFieldStatus(key, 'update')}
                        className={`p-1 rounded text-xs font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                          isUpdate ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'text-neutral-400 hover:text-neutral-200'
                        }`}
                      >
                        <Check className="w-3 h-3" /> Update
                      </button>
                      <button
                        type="button"
                        onClick={() => handleFieldStatus(key, 'skip')}
                        className={`p-1 rounded text-xs font-mono flex items-center gap-1 cursor-pointer transition-colors ${
                          isSkip ? 'bg-red-500/20 text-red-400 border border-red-500/40' : 'text-neutral-400 hover:text-neutral-200'
                        }`}
                      >
                        <X className="w-3 h-3" /> Skip
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-2 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-400 font-mono text-[11px]">
                      <span className="text-[9px] uppercase block text-neutral-500">Current Value:</span>
                      {current || 'None'}
                    </div>
                    {!isSkip && (
                      <div>
                        {key === 'profile.bio' ? (
                          <TextArea
                            rows={2}
                            value={item?.value || ''}
                            onChange={(e) => handleFieldStatus(key, 'edited', e.target.value)}
                          />
                        ) : (
                          <Input
                            value={item?.value || ''}
                            onChange={(e) => handleFieldStatus(key, 'edited', e.target.value)}
                          />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 2. Extracted Experience */}
          <div className="space-y-3 pt-4 border-t border-neutral-800">
            <h3 className="text-xs font-mono text-amber-400 uppercase flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              <span>2. Extracted Career Experience ({extractedData.experience.length} Positions)</span>
            </h3>
            {extractedData.experience.map((exp, idx) => (
              <div key={exp.id || `exp-${idx}-${exp.role}`} className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl justify-between flex">
                <div>
                  <h4 className="text-xs font-semibold text-neutral-100">{exp.role} — {exp.firm}</h4>
                  <p className="text-[10px] text-neutral-400 font-mono mt-0.5">{exp.highlights}</p>
                </div>
                <span className="text-[10px] font-mono text-amber-400">{exp.duration}</span>
              </div>
            ))}
          </div>

          {/* 3. Extracted Education & Certifications */}
          <div className="space-y-3 pt-4 border-t border-neutral-800">
            <h3 className="text-xs font-mono text-amber-400 uppercase flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>3. Extracted Education & Certifications</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {extractedData.education.map((edu, idx) => (
                <div key={edu.id || `edu-${idx}-${edu.degree}`} className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl">
                  <h4 className="text-xs font-semibold text-neutral-100">{edu.degree}</h4>
                  <p className="text-[10px] text-neutral-400 font-mono">{edu.institute} • {edu.year}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Actions Bar */}
          <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
            <span className="text-xs font-mono text-neutral-400">
              Download link will update to: <span className="text-amber-400">{extractedData.fileName}</span>
            </span>

            <div className="flex items-center gap-3">
              <Button variant="secondary" size="sm" onClick={() => handleFinalSave(false)}>
                Save as Draft
              </Button>
              <Button variant="primary" size="sm" onClick={() => handleFinalSave(true)}>
                <CheckCircle2 className="w-4 h-4" />
                <span>Publish to Live Website</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
