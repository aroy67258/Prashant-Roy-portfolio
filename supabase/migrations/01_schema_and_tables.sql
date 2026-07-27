-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL DEFAULT 'Prashant Roy',
  title TEXT NOT NULL DEFAULT 'Principal Architect & Urbanist',
  tagline TEXT DEFAULT 'SPATIAL ELEGANCE meets URBAN HARMONY',
  bio TEXT,
  hero_image TEXT,
  about_image TEXT,
  secondary_image TEXT,
  signature_image TEXT,
  email TEXT,
  phone TEXT,
  location TEXT,
  address TEXT,
  social JSONB DEFAULT '{"linkedin": "", "instagram": "", "behance": ""}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Home Content Table
CREATE TABLE IF NOT EXISTS public.home_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hero_small_tagline TEXT,
  hero_main_heading TEXT,
  hero_description TEXT,
  hero_button1_text TEXT,
  hero_button1_link TEXT,
  hero_button2_text TEXT,
  hero_button2_link TEXT,
  hero_button3_text TEXT,
  hero_button3_link TEXT,
  hero_overlay_opacity NUMERIC DEFAULT 55,
  hero_height NUMERIC DEFAULT 100,
  hero_auto_slide BOOLEAN DEFAULT true,
  hero_slide_duration NUMERIC DEFAULT 7,
  hero_transition_speed NUMERIC DEFAULT 1.2,
  hero_tagline TEXT,
  hero_headline TEXT,
  hero_subheadline TEXT,
  about_preview_tagline TEXT,
  about_preview_headline TEXT,
  about_preview_paragraph1 TEXT,
  about_preview_paragraph2 TEXT,
  about_preview_image TEXT,
  stats JSONB DEFAULT '[]'::jsonb,
  philosophy_label TEXT,
  philosophy_quote TEXT,
  philosophy_author TEXT,
  philosophy_designation TEXT,
  philosophy_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. About Page Table
CREATE TABLE IF NOT EXISTS public.about_page (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_label TEXT,
  page_title TEXT,
  main_heading TEXT,
  paragraph1 TEXT,
  paragraph2 TEXT,
  paragraph3 TEXT,
  about_image TEXT,
  card_name TEXT,
  card_designation TEXT,
  info_location TEXT,
  info_email TEXT,
  info_designation TEXT,
  info_phone TEXT,
  info_website TEXT,
  show_about_image BOOLEAN DEFAULT true,
  show_profile_card BOOLEAN DEFAULT true,
  show_contact_info BOOLEAN DEFAULT true,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Contact Page Table
CREATE TABLE IF NOT EXISTS public.contact_page (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_label TEXT,
  page_title TEXT,
  page_subtitle TEXT,
  studio_name TEXT,
  address TEXT,
  email TEXT,
  phone TEXT,
  office_hours TEXT,
  social_linkedin TEXT,
  social_instagram TEXT,
  social_behance TEXT,
  social_facebook TEXT,
  social_twitter TEXT,
  social_youtube TEXT,
  show_linkedin BOOLEAN DEFAULT true,
  show_instagram BOOLEAN DEFAULT true,
  show_behance BOOLEAN DEFAULT true,
  show_facebook BOOLEAN DEFAULT false,
  show_twitter BOOLEAN DEFAULT false,
  show_youtube BOOLEAN DEFAULT false,
  form_title TEXT,
  form_button_text TEXT,
  project_categories JSONB DEFAULT '[]'::jsonb,
  map_embed_url TEXT,
  show_contact_card BOOLEAN DEFAULT true,
  show_contact_form BOOLEAN DEFAULT true,
  show_google_map BOOLEAN DEFAULT true,
  show_social_links BOOLEAN DEFAULT true,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Hero Media Table
CREATE TABLE IF NOT EXISTS public.hero_media (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL DEFAULT 'image',
  url TEXT NOT NULL,
  poster TEXT,
  title TEXT,
  subtitle TEXT,
  duration NUMERIC DEFAULT 7,
  display_order NUMERIC DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT,
  location TEXT,
  year TEXT,
  client TEXT,
  description TEXT,
  main_image TEXT,
  gallery JSONB DEFAULT '[]'::jsonb,
  is_featured BOOLEAN DEFAULT false,
  is_visible BOOLEAN DEFAULT true,
  display_order NUMERIC DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Experiences Table
CREATE TABLE IF NOT EXISTS public.experiences (
  id TEXT PRIMARY KEY,
  role TEXT NOT NULL,
  firm TEXT NOT NULL,
  location TEXT,
  duration TEXT,
  highlights TEXT,
  is_visible BOOLEAN DEFAULT true,
  display_order NUMERIC DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Skills Table
CREATE TABLE IF NOT EXISTS public.skills (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT,
  level TEXT,
  is_visible BOOLEAN DEFAULT true,
  display_order NUMERIC DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Portfolio PDFs Table
CREATE TABLE IF NOT EXISTS public.portfolio_pdfs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subtitle TEXT,
  pdf_url TEXT NOT NULL,
  file_size TEXT,
  updated_at TEXT,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Resume PDFs Table
CREATE TABLE IF NOT EXISTS public.resume_pdfs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  pdf_url TEXT NOT NULL,
  file_size TEXT,
  updated_at TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. Portfolio Inquiries Table
CREATE TABLE IF NOT EXISTS public.portfolio_inquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  project_type TEXT,
  budget TEXT,
  message TEXT,
  date TEXT,
  status TEXT DEFAULT 'Unread',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. Site Settings Table
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_title TEXT,
  meta_description TEXT,
  keywords TEXT,
  primary_theme_color TEXT DEFAULT '#f59e0b',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. Media Assets Table
CREATE TABLE IF NOT EXISTS public.media_assets (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'Image',
  url TEXT NOT NULL,
  size TEXT,
  date TEXT,
  bucket_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. Admin Users Table
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'Super Administrator',
  status TEXT DEFAULT 'Active',
  last_login TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_projects_order ON public.projects(display_order);
CREATE INDEX IF NOT EXISTS idx_projects_visible ON public.projects(is_visible);
CREATE INDEX IF NOT EXISTS idx_experiences_order ON public.experiences(display_order);
CREATE INDEX IF NOT EXISTS idx_skills_order ON public.skills(display_order);
CREATE INDEX IF NOT EXISTS idx_hero_media_order ON public.hero_media(display_order);
CREATE INDEX IF NOT EXISTS idx_inquiries_date ON public.portfolio_inquiries(date);
