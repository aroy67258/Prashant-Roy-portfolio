import React, { useState, useRef } from 'react';
import { UploadCloud, File, X, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { uploadFileToStorage, isSupabaseConfigured } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';

export const FileUpload = ({
  label,
  value,
  onChange,
  accept = 'image/*,application/pdf',
  bucket = null,
  helperText,
  className = ''
}) => {
  const { addToast } = useToast();
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const fileInputRef = useRef(null);

  const processUpload = async (file) => {
    if (!file) return;

    setIsUploading(true);
    setUploadError(null);

    try {
      if (!isSupabaseConfigured) {
        throw new Error('Supabase Storage connection is not configured.');
      }

      const metadata = await uploadFileToStorage(file, bucket);

      if (!metadata || !metadata.public_url) {
        throw new Error('Storage returned an invalid file URL after upload.');
      }

      if (onChange) {
        onChange(metadata.public_url, file, metadata);
      }
      addToast(`File '${file.name}' uploaded successfully to Supabase Storage!`, 'success');
    } catch (err) {
      console.error('[FileUpload Exception]', err);
      const errMsg = err?.message || 'File upload failed.';
      setUploadError(errMsg);
      addToast(`Upload Failed: ${errMsg}`, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await processUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = async (e) => {
    if (e.target.files && e.target.files[0]) {
      await processUpload(e.target.files[0]);
    }
  };

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="block text-[11px] font-semibold text-[#B5B5B5] font-sans tracking-wider uppercase">
          {label}
        </label>
      )}

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={twMerge(
          clsx(
            'relative border-2 border-dashed rounded-[12px] p-6 text-center cursor-pointer transition-all duration-250 flex flex-col items-center justify-center gap-3',
            isDragging
              ? 'border-[#C8A46B] bg-[#222222] shadow-[0_0_15px_rgba(200,164,107,0.2)]'
              : uploadError
              ? 'border-red-500/80 bg-red-950/10 hover:bg-red-950/20'
              : 'border-[#2E2E2E] bg-[#181818] hover:bg-[#202020] hover:border-[#3E3E3E]',
            className
          )
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileSelect}
          className="hidden"
        />

        {isUploading ? (
          <div className="flex flex-col items-center gap-2 py-4">
            <Loader2 className="w-8 h-8 text-[#C8A46B] animate-spin" />
            <p className="text-xs font-mono text-[#F5F5F5]">Uploading & Syncing with Supabase Storage...</p>
          </div>
        ) : value ? (
          <div className="flex items-center gap-4 w-full p-2 bg-[#202020] rounded-lg border border-[#2E2E2E]">
            {value.match(/\.(jpeg|jpg|gif|png|webp|svg)/i) || value.includes('storage/v1/object/public/images') ? (
              <img src={value} alt="Upload preview" className="w-12 h-12 object-cover rounded-md border border-[#2E2E2E]" />
            ) : (
              <div className="w-12 h-12 rounded-md bg-[#2A2A2A] flex items-center justify-center text-[#C8A46B]">
                <File className="w-6 h-6" />
              </div>
            )}
            <div className="flex-1 text-left min-w-0">
              <p className="text-xs font-medium text-[#F5F5F5] truncate">{value}</p>
              <p className="text-[10px] text-[#8A8A8A] font-mono flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Stored in Supabase Bucket
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (onChange) onChange('');
              }}
              className="p-1.5 rounded-full bg-[#2A2A2A] text-[#8A8A8A] hover:text-[#F5F5F5] hover:bg-red-500/20 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <>
            <div className="w-12 h-12 rounded-full bg-[#222222] border border-[#2E2E2E] flex items-center justify-center text-[#C8A46B]">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#F5F5F5]">
                <span className="text-[#C8A46B] underline">Click to upload</span> or drag and drop
              </p>
              <p className="text-[10px] text-[#8A8A8A] mt-1 font-mono">
                SVG, PNG, JPG, WEBP, MP4, or PDF (Supabase Storage Connected)
              </p>
            </div>
          </>
        )}
      </div>

      {uploadError && (
        <div className="p-3 bg-red-950/40 border border-red-800 rounded-xl flex items-center gap-2 text-xs font-mono text-red-400">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Upload Failed: {uploadError}</span>
        </div>
      )}

      {helperText && !uploadError && <p className="text-xs text-[#8A8A8A] font-sans">{helperText}</p>}
    </div>
  );
};
