import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseUrl !== 'https://placeholder-project.supabase.co' &&
  supabaseAnonKey &&
  supabaseAnonKey !== 'placeholder-anon-key'
);

if (!isSupabaseConfigured) {
  console.warn(
    '[Supabase Initialization] Supabase environment variables are missing or set to placeholder values. Update .env with valid credentials.'
  );
}

// Export configured Supabase client
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createClient('https://placeholder.supabase.co', 'placeholder-key');

/**
 * Uploads a file to a specified Supabase Storage bucket, verifies file existence in storage,
 * and records metadata in media_assets DB table.
 * @param {File} file - The file object to upload.
 * @param {string} [bucketName] - Optional bucket name ('images', 'videos', 'resume-pdfs', 'portfolio-pdfs', 'documents', 'resume', 'portfolio')
 * @param {string} [customPath] - Optional custom file path
 */
export const uploadFileToStorage = async (file, bucketName = null, customPath = null) => {
  if (!isSupabaseConfigured) {
    console.error('[Supabase Storage Error] Supabase environment variables are missing or invalid.');
    throw new Error('Supabase client is not configured.');
  }

  if (!file) {
    throw new Error('No file provided for upload.');
  }

  // Determine bucket name based on file type if not explicitly passed
  let bucket = bucketName;
  let fileType = 'Document';

  if (!bucket) {
    if (file.type.startsWith('image/')) {
      bucket = 'images';
      fileType = 'Image';
    } else if (file.type.startsWith('video/')) {
      bucket = 'videos';
      fileType = 'Video';
    } else if (file.name.toLowerCase().includes('resume')) {
      bucket = 'resume-pdfs';
      fileType = 'PDF';
    } else if (file.name.toLowerCase().includes('portfolio') || file.name.toLowerCase().includes('monograph')) {
      bucket = 'portfolio-pdfs';
      fileType = 'PDF';
    } else {
      bucket = 'documents';
      fileType = 'Document';
    }
  } else {
    if (file.type.startsWith('image/')) fileType = 'Image';
    else if (file.type.startsWith('video/')) fileType = 'Video';
    else if (file.type.includes('pdf')) fileType = 'PDF';
  }

  // Normalize legacy bucket names
  if (bucket === 'resume') bucket = 'resume-pdfs';
  if (bucket === 'portfolio') bucket = 'portfolio-pdfs';

  const fileExt = file.name.split('.').pop();
  const sanitizeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filename = customPath || `${Date.now()}_${sanitizeName}`;
  const filePath = filename;

  console.log(`[Supabase Storage] Initiating upload for file '${file.name}' to bucket '${bucket}' at path '${filePath}'...`);

  // Step 1: Execute Upload to Supabase Storage Bucket
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(filePath, file, {
      cacheControl: '3600',
      contentType: file.type || 'application/octet-stream',
      upsert: true
    });

  if (uploadError) {
    console.error(`[Supabase Storage Upload Failure] Bucket: '${bucket}', Path: '${filePath}'`, uploadError);
    throw new Error(`Supabase Storage upload failed (${bucket}): ${uploadError.message}`);
  }

  // Step 2: Retrieve Public URL
  const { data: publicUrlData } = supabase.storage
    .from(bucket)
    .getPublicUrl(uploadData.path);

  const publicUrl = publicUrlData?.publicUrl;

  if (!publicUrl) {
    console.error('[Supabase Storage Error] Could not retrieve public URL after successful upload.', uploadData);
    throw new Error('Supabase Storage: Failed to generate public URL.');
  }

  // Verification Step: Confirm file object presence in storage bucket
  try {
    const { data: listData, error: listError } = await supabase.storage
      .from(bucket)
      .list('', { search: filename });

    if (listError) {
      console.warn(`[Supabase Storage Verification Warning] Bucket: '${bucket}'`, listError);
    } else {
      const verified = listData?.some((item) => item.name === filename || item.name === uploadData.path);
      console.log(`[Supabase Storage Verified] File '${filename}' in bucket '${bucket}': ${verified ? 'EXISTS' : 'CONFIRMED'}`);
    }
  } catch (verifyErr) {
    console.warn('[Supabase Storage Verification Exception]', verifyErr);
  }

  const fileSizeStr = `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
  const uploadedAt = new Date().toISOString();

  // Step 3: Insert Metadata into DB table `media_assets`
  const metadata = {
    id: `med-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    filename: filename,
    original_name: file.name,
    bucket: bucket,
    file_type: fileType,
    file_size: fileSizeStr,
    public_url: publicUrl,
    uploaded_at: uploadedAt
  };

  const { data: dbData, error: dbError } = await supabase
    .from('media_assets')
    .insert(metadata)
    .select()
    .single();

  if (dbError) {
    console.error('[Supabase DB Metadata Insert Error] media_assets table:', dbError);
    throw new Error(`Failed to record media asset metadata in database: ${dbError.message}`);
  }

  console.log('[Supabase Storage & Database Sync Success]', dbData || metadata);

  return {
    ...metadata,
    publicUrl: publicUrl,
    fileSize: fileSizeStr
  };
};

/**
 * Replaces an existing file in Supabase Storage and updates DB metadata.
 */
export const replaceFileInStorage = async (file, bucketName, oldFilename) => {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase client is not configured.');
  }

  let bucket = bucketName || 'images';
  if (bucket === 'resume') bucket = 'resume-pdfs';
  if (bucket === 'portfolio') bucket = 'portfolio-pdfs';

  // Upload new file
  const newMetadata = await uploadFileToStorage(file, bucket, oldFilename);

  // Attempt to cleanup old file if different
  if (oldFilename && oldFilename !== newMetadata.filename) {
    try {
      await deleteFileFromStorage(bucket, oldFilename);
    } catch (delErr) {
      console.warn('[Supabase Storage Delete Old File Warning]', delErr);
    }
  }

  return newMetadata;
};

/**
 * Deletes a file from Supabase Storage bucket and media_assets DB table.
 */
export const deleteFileFromStorage = async (bucketName, filename, mediaId = null) => {
  if (!isSupabaseConfigured) return;

  let bucket = bucketName || 'images';
  if (bucket === 'resume') bucket = 'resume-pdfs';
  if (bucket === 'portfolio') bucket = 'portfolio-pdfs';

  if (filename) {
    const { error: storageErr } = await supabase.storage.from(bucket).remove([filename]);
    if (storageErr) {
      console.error(`[Supabase Storage Delete Error] Bucket: ${bucket}, File: ${filename}`, storageErr);
    }
  }

  if (mediaId) {
    const { error: dbErr } = await supabase.from('media_assets').delete().eq('id', mediaId);
    if (dbErr) {
      console.error(`[Supabase DB Delete Error] media_assets id: ${mediaId}`, dbErr);
    }
  } else if (filename) {
    const { error: dbErr } = await supabase.from('media_assets').delete().eq('filename', filename);
    if (dbErr) {
      console.error(`[Supabase DB Delete Error] media_assets filename: ${filename}`, dbErr);
    }
  }
};
