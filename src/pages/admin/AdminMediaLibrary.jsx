import React, { useState, useEffect, useRef } from 'react';
import { useToast } from '../../context/ToastContext';
import { 
  supabase, 
  uploadFileToStorage, 
  replaceFileInStorage, 
  deleteFileFromStorage, 
  isSupabaseConfigured 
} from '../../lib/supabase';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { 
  UploadCloud, 
  Grid, 
  List as ListIcon, 
  FileText, 
  Image as ImageIcon, 
  Trash2, 
  Eye, 
  Search,
  Loader2,
  RefreshCw,
  Download,
  Video,
  FileCheck
} from 'lucide-react';

export const AdminMediaLibrary = () => {
  const { addToast } = useToast();
  const fileInputRef = useRef(null);
  const replaceInputRef = useRef(null);

  const [viewMode, setViewMode] = useState('grid');
  const [selectedType, setSelectedType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewMedia, setPreviewMedia] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [replacingAsset, setReplacingAsset] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [mediaItems, setMediaItems] = useState([]);

  // Fetch Media Assets from Supabase DB Table
  const loadMedia = async () => {
    if (!isSupabaseConfigured) return;
    const { data, error } = await supabase
      .from('media_assets')
      .select('*')
      .order('uploaded_at', { ascending: false });
    
    if (!error && data) {
      setMediaItems(data);
    }
  };

  useEffect(() => {
    loadMedia();
  }, []);

  const filteredMedia = mediaItems.filter((item) => {
    const assetType = item.file_type || item.type || 'Document';
    const name = item.original_name || item.filename || item.name || '';
    const matchesType = selectedType === 'All' || assetType.toLowerCase() === selectedType.toLowerCase();
    const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  // Handle Drag & Drop Events
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      await processFilesUpload(Array.from(files));
    }
  };

  // Upload Processing
  const processFilesUpload = async (fileList) => {
    setIsUploading(true);
    let successCount = 0;

    for (const file of fileList) {
      try {
        const metadata = await uploadFileToStorage(file);
        if (metadata?.public_url) {
          successCount++;
        }
      } catch (err) {
        console.error('[AdminMediaLibrary Upload Failure]', err);
        addToast(`Failed to upload ${file.name}: ${err.message}`, 'error');
      }
    }

    if (successCount > 0) {
      addToast(`Successfully uploaded ${successCount} asset(s) to Supabase Storage & Database!`, 'success');
      await loadMedia();
    }
    setIsUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFileInputChange = async (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await processFilesUpload(Array.from(files));
    }
  };

  // Handle Replace Asset
  const handleReplaceAsset = (asset) => {
    setReplacingAsset(asset);
    replaceInputRef.current?.click();
  };

  const handleReplaceFileSelected = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !replacingAsset) return;

    setIsUploading(true);
    try {
      const bucket = replacingAsset.bucket || 'images';
      const updatedMetadata = await replaceFileInStorage(file, bucket, replacingAsset.filename);
      addToast(`Asset '${replacingAsset.filename}' replaced successfully!`, 'success');
      await loadMedia();
    } catch (err) {
      console.error('Replace error:', err);
      addToast('Failed to replace file in Supabase Storage', 'error');
    } finally {
      setIsUploading(false);
      setReplacingAsset(null);
      if (replaceInputRef.current) replaceInputRef.current.value = '';
    }
  };

  // Handle Delete Asset
  const handleDelete = async () => {
    if (!deletingId) return;

    const target = mediaItems.find((m) => m.id === deletingId);
    if (target) {
      await deleteFileFromStorage(target.bucket || 'images', target.filename, target.id);
      setMediaItems((prev) => prev.filter((m) => m.id !== deletingId));
      addToast('Media asset deleted from Supabase Storage & Database', 'error');
    }
    setDeletingId(null);
  };

  // Handle Download Asset
  const handleDownload = (item) => {
    const url = item.public_url || item.url;
    const name = item.original_name || item.filename || 'download';
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    addToast(`Downloading ${name}...`, 'info');
  };

  return (
    <div className="space-y-6">
      {/* Hidden File Inputs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInputChange}
        className="hidden"
        multiple
        accept="image/*,video/*,application/pdf"
      />

      <input
        type="file"
        ref={replaceInputRef}
        onChange={handleReplaceFileSelected}
        className="hidden"
        accept="image/*,video/*,application/pdf"
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold font-heading text-neutral-100">Media Management System</h1>
          <p className="text-xs text-neutral-400">
            Supabase Storage Buckets (`images`, `videos`, `resume`, `portfolio`, `documents`) & `media_assets` DB Sync.
          </p>
        </div>
        <Button 
          variant="primary" 
          size="sm" 
          disabled={isUploading}
          onClick={() => fileInputRef.current?.click()}
        >
          {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
          <span>{isUploading ? 'Uploading to Supabase...' : 'Upload Media Asset'}</span>
        </Button>
      </div>

      {/* Interactive Drag & Drop Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-3 ${
          isDragging
            ? 'border-amber-500 bg-amber-500/10 scale-[1.01]'
            : 'border-neutral-800 bg-neutral-900/40 hover:border-neutral-700 hover:bg-neutral-900/60'
        }`}
      >
        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <UploadCloud className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm font-semibold text-neutral-200">
            Drag & Drop media files here, or <span className="text-amber-400 underline">browse your device</span>
          </p>
          <p className="text-xs text-neutral-500 font-mono mt-1">
            Supports High-Res Images (JPG, PNG, WEBP), Architectural Videos (MP4, WEBM), & Blueprint PDFs
          </p>
        </div>
      </div>

      {/* Filter and View Mode Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-neutral-900/60 p-4 rounded-2xl border border-neutral-800">
        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          {['All', 'Image', 'Video', 'PDF', 'Document'].map((t) => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                selectedType === t
                  ? 'bg-amber-500 text-neutral-950 font-bold'
                  : 'bg-neutral-800 text-neutral-400 hover:text-neutral-200'
              }`}
            >
              {t === 'All' ? 'All Assets' : `${t}s`}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-full sm:w-60">
            <Input
              placeholder="Search by file name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-neutral-950 py-1.5"
            />
          </div>

          <div className="flex items-center border border-neutral-800 rounded-lg p-1 bg-neutral-950">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-amber-500/20 text-amber-400' : 'text-neutral-500'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-amber-500/20 text-amber-400' : 'text-neutral-500'}`}
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid or List Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredMedia.map((media) => {
            const url = media.public_url || media.url;
            const name = media.original_name || media.filename || media.name;
            const type = media.file_type || media.type || 'Document';
            const size = media.file_size || media.size || '1.0 MB';
            const bucket = media.bucket || 'images';

            return (
              <div key={media.id} className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden group flex flex-col justify-between">
                <div className="aspect-video relative overflow-hidden bg-neutral-950 flex items-center justify-center">
                  {type === 'Image' ? (
                    <img src={url} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  ) : type === 'Video' ? (
                    <Video className="w-12 h-12 text-amber-400" />
                  ) : (
                    <FileText className="w-12 h-12 text-amber-400" />
                  )}

                  {/* Overlay Actions */}
                  <div className="absolute inset-0 bg-neutral-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => setPreviewMedia(media)}
                      title="Preview Asset"
                      className="p-2 rounded-lg bg-neutral-900 text-neutral-200 hover:text-amber-400 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleReplaceAsset(media)}
                      title="Replace File"
                      className="p-2 rounded-lg bg-neutral-900 text-neutral-200 hover:text-amber-400 cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDownload(media)}
                      title="Download File"
                      className="p-2 rounded-lg bg-neutral-900 text-neutral-200 hover:text-emerald-400 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeletingId(media.id)}
                      title="Delete Asset"
                      className="p-2 rounded-lg bg-neutral-900 text-neutral-200 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-xs font-mono text-neutral-200 truncate">{name}</p>
                  <div className="flex items-center justify-between mt-2 text-[10px] font-mono text-neutral-500">
                    <span>{size}</span>
                    <Badge variant="amber">{bucket}</Badge>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-800 text-[10px] font-mono text-neutral-400 uppercase">
                <th className="py-3 px-4">Asset</th>
                <th className="py-3 px-4">Bucket</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Size</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800 text-xs font-sans">
              {filteredMedia.map((media) => {
                const url = media.public_url || media.url;
                const name = media.original_name || media.filename || media.name;
                const type = media.file_type || media.type || 'Document';
                const size = media.file_size || media.size || '1.0 MB';
                const bucket = media.bucket || 'images';

                return (
                  <tr key={media.id} className="hover:bg-neutral-850">
                    <td className="py-3 px-4 flex items-center gap-3">
                      {type === 'Image' ? (
                        <ImageIcon className="w-4 h-4 text-amber-400" />
                      ) : type === 'Video' ? (
                        <Video className="w-4 h-4 text-amber-400" />
                      ) : (
                        <FileText className="w-4 h-4 text-amber-400" />
                      )}
                      <span className="font-mono text-neutral-200">{name}</span>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="amber">{bucket}</Badge>
                    </td>
                    <td className="py-3 px-4 text-neutral-400 font-mono text-[11px]">{type}</td>
                    <td className="py-3 px-4 text-neutral-400 font-mono text-[11px]">{size}</td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setPreviewMedia(media)}
                          title="Preview"
                          className="p-1.5 text-neutral-400 hover:text-amber-400 cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleReplaceAsset(media)}
                          title="Replace"
                          className="p-1.5 text-neutral-400 hover:text-amber-400 cursor-pointer"
                        >
                          <RefreshCw className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDownload(media)}
                          title="Download"
                          className="p-1.5 text-neutral-400 hover:text-emerald-400 cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeletingId(media.id)}
                          title="Delete"
                          className="p-1.5 text-neutral-400 hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deletingId)}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDelete}
        title="Remove Media Asset"
        message="Are you sure you want to permanently delete this media asset from Supabase Storage and the database?"
      />

      {/* Interactive Preview Modal */}
      {previewMedia && (
        <Modal 
          isOpen={Boolean(previewMedia)} 
          onClose={() => setPreviewMedia(null)} 
          title={previewMedia.original_name || previewMedia.filename || previewMedia.name}
        >
          <div className="space-y-4">
            <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 flex items-center justify-center min-h-[250px]">
              {(previewMedia.file_type || previewMedia.type) === 'Image' ? (
                <img 
                  src={previewMedia.public_url || previewMedia.url} 
                  alt={previewMedia.filename} 
                  className="max-h-96 object-contain rounded-lg" 
                />
              ) : (previewMedia.file_type || previewMedia.type) === 'Video' ? (
                <video 
                  controls 
                  src={previewMedia.public_url || previewMedia.url} 
                  className="max-h-96 w-full rounded-lg" 
                />
              ) : (
                <div className="flex flex-col items-center space-y-3">
                  <FileText className="w-16 h-16 text-amber-400" />
                  <a 
                    href={previewMedia.public_url || previewMedia.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-amber-400 hover:underline flex items-center gap-2"
                  >
                    <span>Open PDF Document in New Window</span>
                    <Download className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
            <div className="flex justify-between text-xs font-mono text-neutral-400 border-t border-neutral-800 pt-3">
              <span>Bucket: {previewMedia.bucket || 'images'}</span>
              <span>Size: {previewMedia.file_size || previewMedia.size}</span>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
