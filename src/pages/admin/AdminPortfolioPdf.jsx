import React, { useState, useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { uploadFileToStorage, deleteFileFromStorage } from '../../lib/supabase';
import { 
  FileText, 
  UploadCloud, 
  RefreshCw, 
  Trash2, 
  Eye, 
  Save, 
  Loader2,
  ArrowUp,
  ArrowDown,
  Edit3,
  CheckCircle2,
  Plus
} from 'lucide-react';

export const AdminPortfolioPdf = () => {
  const { 
    portfolioPdfs, 
    addPortfolioPdf, 
    updatePortfolioPdf, 
    deletePortfolioPdf, 
    reorderPortfolioPdfs,
    setPortfolioPdfs,
    fetchPortfolioPdfs
  } = usePortfolio();

  const { addToast } = useToast();

  const [isUploading, setIsUploading] = useState(false);
  const [previewPdf, setPreviewPdf] = useState(null);
  const [editingPdf, setEditingPdf] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [replacingPdf, setReplacingPdf] = useState(null);

  const [editTitle, setEditTitle] = useState('');

  const uploadInputRef = useRef(null);
  const replaceInputRef = useRef(null);

  const getStorageFilename = (url) => {
    if (!url) return null;
    const parts = url.split('/');
    return parts[parts.length - 1];
  };

  // Upload Multiple or Single Portfolio PDFs
  const handleMultiplePdfUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    let successCount = 0;

    for (const file of Array.from(files)) {
      if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
        addToast(`Skipped ${file.name}: only PDF files allowed.`, 'error');
        continue;
      }

      try {
        // Step 1: Log Upload started
        console.log(`[Upload Pipeline] Step 1: Upload started for '${file.name}'`);

        // Step 2: Storage upload & media_assets DB record
        const metadata = await uploadFileToStorage(file, 'portfolio-pdfs');
        if (!metadata || (!metadata.public_url && !metadata.publicUrl)) {
          throw new Error('Supabase Storage failed to return public file URL.');
        }

        const publicUrl = metadata.public_url || metadata.publicUrl;
        const fileSizeStr = metadata.file_size || metadata.fileSize;
        console.log(`[Upload Pipeline] Step 2: Storage upload success -> URL: ${publicUrl}`);

        // Step 3: Insert record into portfolio_pdfs table
        const cleanTitle = file.name.replace(/\.[^/.]+$/, '');
        const insertedItem = await addPortfolioPdf({
          title: cleanTitle,
          pdfUrl: publicUrl,
          fileSize: fileSizeStr,
          updatedAt: new Date().toISOString().split('T')[0]
        });
        console.log(`[Upload Pipeline] Step 3: Database insert success -> Item ID: ${insertedItem?.id || 'Inserted'}`);

        // Step 4: Refresh portfolio list from Supabase
        await fetchPortfolioPdfs();
        console.log(`[Upload Pipeline] Step 4: Refresh success from Supabase DB!`);

        successCount++;
      } catch (err) {
        console.error('[Upload Pipeline Failure]', err);
        addToast(`Failed to upload ${file.name}: ${err.message}`, 'error');
      }
    }

    if (successCount > 0) {
      addToast(`Successfully uploaded & saved ${successCount} Portfolio PDF(s) to Supabase!`, 'success');
    }
    setIsUploading(false);
    if (uploadInputRef.current) uploadInputRef.current.value = '';
  };

  // Replace File for an existing Portfolio PDF item
  const handleReplaceFileSelected = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !replacingPdf) return;

    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      addToast('Please select a valid PDF file.', 'error');
      return;
    }

    setIsUploading(true);
    try {
      console.log(`[Upload Pipeline] Step 1: Replacement upload started for '${file.name}'`);

      // Remove old file from Supabase Storage portfolio-pdfs bucket
      if (replacingPdf.pdfUrl) {
        const oldFilename = getStorageFilename(replacingPdf.pdfUrl);
        if (oldFilename) {
          await deleteFileFromStorage('portfolio-pdfs', oldFilename);
          await deleteFileFromStorage('portfolio', oldFilename);
        }
      }

      // Step 2: Storage Upload
      const metadata = await uploadFileToStorage(file, 'portfolio-pdfs');
      const publicUrl = metadata.public_url || metadata.publicUrl;
      const fileSizeStr = metadata.file_size || metadata.fileSize;
      console.log(`[Upload Pipeline] Step 2: Storage upload success -> URL: ${publicUrl}`);

      // Step 3: Database update
      await updatePortfolioPdf(replacingPdf.id, {
        pdfUrl: publicUrl,
        fileSize: fileSizeStr,
        updatedAt: new Date().toISOString().split('T')[0]
      });
      console.log(`[Upload Pipeline] Step 3: Database update success for ID: ${replacingPdf.id}`);

      // Step 4: Refresh list
      await fetchPortfolioPdfs();
      console.log(`[Upload Pipeline] Step 4: Refresh success from Supabase DB!`);

      addToast(`Replaced PDF for "${replacingPdf.title}"`, 'success');
    } catch (err) {
      console.error('[Upload Pipeline Replace Error]', err);
      addToast(`Failed to replace PDF file: ${err.message}`, 'error');
    } finally {
      setIsUploading(false);
      setReplacingPdf(null);
      if (replaceInputRef.current) replaceInputRef.current.value = '';
    }
  };

  // Edit Title Save Action
  const handleOpenEditModal = (pdf) => {
    setEditingPdf(pdf);
    setEditTitle(pdf.title || '');
  };

  const handleSaveTitle = async (e) => {
    e.preventDefault();
    if (!editingPdf) return;
    try {
      await updatePortfolioPdf(editingPdf.id, { title: editTitle });
      addToast('Portfolio title updated in database!', 'success');
      setEditingPdf(null);
    } catch (err) {
      console.error('Title save error:', err);
      addToast(`Failed to update title: ${err.message}`, 'error');
    }
  };

  // Delete Action
  const handleDeleteConfirm = async () => {
    if (deletingId) {
      try {
        await deletePortfolioPdf(deletingId);
        addToast('Portfolio PDF removed from database and storage.', 'info');
      } catch (err) {
        console.error('Delete error:', err);
        addToast(`Failed to delete PDF: ${err.message}`, 'error');
      } finally {
        setDeletingId(null);
      }
    }
  };

  // Reorder Actions
  const handleMoveUp = async (id) => {
    try {
      await reorderPortfolioPdfs(id, 'up');
    } catch (err) {
      console.error('Reorder error:', err);
      addToast(`Failed to reorder: ${err.message}`, 'error');
    }
  };

  const handleMoveDown = async (id) => {
    try {
      await reorderPortfolioPdfs(id, 'down');
    } catch (err) {
      console.error('Reorder error:', err);
      addToast(`Failed to reorder: ${err.message}`, 'error');
    }
  };

  // Save All Changes Action
  const handleSaveAll = async () => {
    try {
      await setPortfolioPdfs(portfolioPdfs);
      addToast('All portfolio PDF changes and order saved to database!', 'success');
    } catch (err) {
      console.error('Save all error:', err);
      addToast(`Failed to save portfolio PDFs: ${err.message}`, 'error');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Hidden File Inputs */}
      <input
        type="file"
        ref={uploadInputRef}
        onChange={handleMultiplePdfUpload}
        className="hidden"
        multiple
        accept="application/pdf"
      />
      <input
        type="file"
        ref={replaceInputRef}
        onChange={handleReplaceFileSelected}
        className="hidden"
        accept="application/pdf"
      />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-4">
        <div>
          <h1 className="text-xl font-bold font-heading text-neutral-100">Portfolio PDFs Manager</h1>
          <p className="text-xs text-neutral-400">
            Upload, edit titles, replace, reorder, and preview multiple portfolio PDFs. Stored in Supabase Storage "portfolio" bucket.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button 
            variant="secondary" 
            size="sm" 
            disabled={isUploading}
            onClick={() => uploadInputRef.current?.click()}
          >
            {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            <span>Upload Portfolio PDF</span>
          </Button>

          <Button variant="primary" size="sm" onClick={handleSaveAll}>
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </Button>
        </div>
      </div>

      {/* Upload Zone / Dropzone */}
      <div
        onClick={() => uploadInputRef.current?.click()}
        className="border-2 border-dashed border-neutral-800 hover:border-amber-500/50 bg-neutral-900/50 hover:bg-neutral-900 p-6 rounded-2xl text-center cursor-pointer transition-all flex flex-col items-center justify-center space-y-2"
      >
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <UploadCloud className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-semibold text-neutral-200">
            Click or drag & drop to upload <span className="text-amber-400">multiple Portfolio PDFs</span>
          </p>
          <p className="text-[10px] text-neutral-500 font-mono">
            Files stored in Supabase Storage `portfolio` bucket and synced with website
          </p>
        </div>
      </div>

      {/* Portfolio PDF List */}
      <div className="space-y-4">
        {portfolioPdfs.length === 0 ? (
          <div className="p-12 text-center bg-neutral-900 border border-neutral-800 rounded-2xl space-y-2">
            <FileText className="w-10 h-10 text-neutral-600 mx-auto" />
            <p className="text-sm text-neutral-300 font-semibold">No Portfolio PDFs Uploaded</p>
            <p className="text-xs text-neutral-500 font-mono">Upload your portfolio documents to display on the public website.</p>
          </div>
        ) : (
          portfolioPdfs.map((pdf, index) => (
            <div 
              key={pdf.id} 
              className="bg-neutral-900 border border-neutral-800 p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:border-neutral-700 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-neutral-500 bg-neutral-950 px-2 py-0.5 rounded border border-neutral-800">
                      #{index + 1}
                    </span>
                    <h3 className="text-sm font-bold font-sans text-neutral-100">{pdf.title}</h3>
                  </div>
                  <p className="text-xs text-neutral-400 font-mono flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>File Size: {pdf.fileSize || '1.0 MB'}</span>
                    <span>•</span>
                    <span>Uploaded: {pdf.updatedAt}</span>
                  </p>
                </div>
              </div>

              {/* Controls: Reorder, Edit Title, Replace, Preview, Delete */}
              <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                {/* Reorder Buttons */}
                <button
                  disabled={index === 0}
                  onClick={() => handleMoveUp(pdf.id)}
                  title="Move Up"
                  className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-amber-400 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  disabled={index === portfolioPdfs.length - 1}
                  onClick={() => handleMoveDown(pdf.id)}
                  title="Move Down"
                  className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-amber-400 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>

                {/* Edit Title Button */}
                <button
                  onClick={() => handleOpenEditModal(pdf)}
                  title="Edit Portfolio Title"
                  className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-amber-400 cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                </button>

                {/* Replace Button */}
                <button
                  onClick={() => {
                    setReplacingPdf(pdf);
                    replaceInputRef.current?.click();
                  }}
                  title="Replace PDF File"
                  className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-amber-400 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>

                {/* Preview Button */}
                <button
                  onClick={() => setPreviewPdf(pdf)}
                  title="Preview PDF"
                  className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-amber-400 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                </button>

                {/* Delete Button */}
                <button
                  onClick={() => setDeletingId(pdf.id)}
                  title="Delete Portfolio PDF"
                  className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-red-400 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Edit Title Modal */}
      {editingPdf && (
        <Modal
          isOpen={Boolean(editingPdf)}
          onClose={() => setEditingPdf(null)}
          title="Edit Portfolio Title"
        >
          <form onSubmit={handleSaveTitle} className="space-y-4">
            <Input
              label="Portfolio Document Title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="e.g. Architectural Portfolio 2025 - Selected Works"
              required
            />
            <div className="pt-3 flex justify-end gap-3">
              <Button type="button" variant="secondary" size="sm" onClick={() => setEditingPdf(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Save Title
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={Boolean(deletingId)}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Portfolio PDF"
        message="Are you sure you want to delete this portfolio PDF? The file will be removed from Supabase Storage and database."
      />

      {/* Interactive Preview Modal */}
      {previewPdf && (
        <Modal
          isOpen={Boolean(previewPdf)}
          onClose={() => setPreviewPdf(null)}
          title={previewPdf.title}
          maxWidth="max-w-5xl"
        >
          <div className="h-[75vh] w-full bg-neutral-950 rounded-xl overflow-hidden border border-neutral-800">
            <iframe
              src={previewPdf.pdfUrl}
              title={previewPdf.title}
              className="w-full h-full border-none"
            />
          </div>
        </Modal>
      )}
    </div>
  );
};
