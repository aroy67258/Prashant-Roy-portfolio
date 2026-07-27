-- Create Storage Buckets
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
  ('images', 'images', true, 52428800, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']),
  ('videos', 'videos', true, 524288000, ARRAY['video/mp4', 'video/webm', 'video/ogg']),
  ('resume-pdfs', 'resume-pdfs', true, 52428800, ARRAY['application/pdf']),
  ('portfolio-pdfs', 'portfolio-pdfs', true, 104857600, ARRAY['application/pdf']),
  ('documents', 'documents', true, 52428800, NULL)
ON CONFLICT (id) DO UPDATE SET 
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;
