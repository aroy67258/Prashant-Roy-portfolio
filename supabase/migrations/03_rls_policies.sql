-- Enable RLS on all public tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.home_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.about_page ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_page ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_pdfs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resume_pdfs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Helper to drop policy if exists
DO $$ 
DECLARE
  t text;
BEGIN
  FOR t IN SELECT unnest(ARRAY[
    'profiles', 'home_content', 'about_page', 'contact_page', 
    'hero_media', 'projects', 'experiences', 'skills', 
    'portfolio_pdfs', 'resume_pdfs', 'portfolio_inquiries', 
    'site_settings', 'media_assets', 'admin_users'
  ]) LOOP
    EXECUTE format('DROP POLICY IF EXISTS "Public read access" ON public.%I', t);
    EXECUTE format('DROP POLICY IF EXISTS "Full access for cms" ON public.%I', t);
  END LOOP;
END $$;

-- Public Read Policies
CREATE POLICY "Public read access" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.home_content FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.about_page FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.contact_page FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.hero_media FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.experiences FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.skills FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.portfolio_pdfs FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.resume_pdfs FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.portfolio_inquiries FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.media_assets FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.admin_users FOR SELECT USING (true);

-- Full write access policies (for CMS and website interactions)
CREATE POLICY "Full access for cms" ON public.profiles FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.home_content FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.about_page FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.contact_page FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.hero_media FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.projects FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.experiences FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.skills FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.portfolio_pdfs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.resume_pdfs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.portfolio_inquiries FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.site_settings FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.media_assets FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Full access for cms" ON public.admin_users FOR ALL USING (true) WITH CHECK (true);

-- Storage Objects Policies
DROP POLICY IF EXISTS "Public read storage" ON storage.objects;
DROP POLICY IF EXISTS "Public write storage" ON storage.objects;
DROP POLICY IF EXISTS "Public update storage" ON storage.objects;
DROP POLICY IF EXISTS "Public delete storage" ON storage.objects;

CREATE POLICY "Public read storage" ON storage.objects FOR SELECT USING (
  bucket_id IN ('images', 'videos', 'resume-pdfs', 'portfolio-pdfs', 'documents')
);

CREATE POLICY "Public write storage" ON storage.objects FOR INSERT WITH CHECK (
  bucket_id IN ('images', 'videos', 'resume-pdfs', 'portfolio-pdfs', 'documents')
);

CREATE POLICY "Public update storage" ON storage.objects FOR UPDATE USING (
  bucket_id IN ('images', 'videos', 'resume-pdfs', 'portfolio-pdfs', 'documents')
);

CREATE POLICY "Public delete storage" ON storage.objects FOR DELETE USING (
  bucket_id IN ('images', 'videos', 'resume-pdfs', 'portfolio-pdfs', 'documents')
);
