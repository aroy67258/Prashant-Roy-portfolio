-- Clear existing data if any
TRUNCATE TABLE public.profiles CASCADE;
TRUNCATE TABLE public.home_content CASCADE;
TRUNCATE TABLE public.about_page CASCADE;
TRUNCATE TABLE public.contact_page CASCADE;
TRUNCATE TABLE public.hero_media CASCADE;
TRUNCATE TABLE public.projects CASCADE;
TRUNCATE TABLE public.experiences CASCADE;
TRUNCATE TABLE public.skills CASCADE;
TRUNCATE TABLE public.portfolio_pdfs CASCADE;
TRUNCATE TABLE public.resume_pdfs CASCADE;
TRUNCATE TABLE public.portfolio_inquiries CASCADE;
TRUNCATE TABLE public.site_settings CASCADE;
TRUNCATE TABLE public.media_assets CASCADE;
TRUNCATE TABLE public.admin_users CASCADE;

-- 1. Seed Profiles
INSERT INTO public.profiles (
  id, name, title, tagline, bio, hero_image, about_image, secondary_image, signature_image, email, phone, location, address, social
) VALUES (
  'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  'Prashant Roy',
  'Principal Architect & Urbanist',
  'SPATIAL ELEGANCE meets URBAN HARMONY',
  'Architectural visionary specializing in sustainable high-density developments, parametric facade systems, and biophilic residential design with over a decade of practice across Asia and Europe.',
  '/hero/hero_arch_villa.png',
  '/hero/hero_arch_interior.png',
  '/hero/hero_arch_pavilion.png',
  '',
  'contact@prashantroy.arch',
  '+91 98765 43210',
  'New Delhi, India',
  'Studio 402, Architectural Guild Towers, Barakhamba Road, New Delhi 110001',
  '{"linkedin": "https://linkedin.com/in/prashantroy-arch", "instagram": "https://instagram.com/prashantroy.studio", "behance": "https://behance.net/prashantroy"}'::jsonb
);

-- 2. Seed Home Content
INSERT INTO public.home_content (
  id, hero_small_tagline, hero_main_heading, hero_description,
  hero_button1_text, hero_button1_link, hero_button2_text, hero_button2_link, hero_button3_text, hero_button3_link,
  hero_overlay_opacity, hero_height, hero_auto_slide, hero_slide_duration, hero_transition_speed,
  hero_tagline, hero_headline, hero_subheadline,
  about_preview_tagline, about_preview_headline, about_preview_paragraph1, about_preview_paragraph2, about_preview_image,
  stats, philosophy_label, philosophy_quote, philosophy_author, philosophy_designation, philosophy_visible
) VALUES (
  'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
  'ARCHITECT | URBAN DESIGNER | MASTER PLANNER | BIM SPECIALIST',
  'Prashant Roy',
  'Designing places that connect people, nature, and the future.',
  'View Projects', '/projects',
  'Download Resume', '',
  'Contact Me', '/contact',
  55, 100, true, 7, 1.2,
  'SPATIAL ELEGANCE meets URBAN HARMONY',
  'CRAFTING SUSTAINABLE LANDMARKS & TIMELESS STRUCTURES',
  'Leading architectural design studio focused on luxury residential estates, civic masterplans, and regenerative commercial towers.',
  '01 / STUDIO PROFILE',
  'Bridging technical rigor, environmental context, and spatial elegance.',
  'Prashant Roy is a Principal Architect, Urban Designer, Master Planner, and BIM Specialist with over a decade of practice across Asia and Europe. His practice specializes in high-performance residential estates, commercial hubs, and ecological civic master plans.',
  'Utilizing state-of-the-art computational modeling, daylight analysis, and climate-responsive detailing, every structure is designed to connect people, nature, and enduring architectural form.',
  '/hero/hero_arch_interior.png',
  '[{"label": "Years Experience", "value": "12+"}, {"label": "Completed Projects", "value": "45+"}, {"label": "Design Awards", "value": "14"}, {"label": "Built Area (Sq.Ft)", "value": "2.5M+"}]'::jsonb,
  '03 / DESIGN PHILOSOPHY',
  '"Architecture must bridge the gap between technical rigor and environmental context. Every structure is a dialogue between human life and natural geometry."',
  'Prashant Roy',
  'Principal Architect',
  true
);

-- 3. Seed About Page
INSERT INTO public.about_page (
  id, section_label, page_title, main_heading, paragraph1, paragraph2, paragraph3,
  about_image, card_name, card_designation, info_location, info_email, info_designation, info_phone, info_website,
  show_about_image, show_profile_card, show_contact_info, meta_title, meta_description
) VALUES (
  'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a33',
  '01 / PROFILE',
  'About Prashant Roy',
  'Blending precision engineering, sustainable systems, and human-centric design.',
  'Architectural visionary specializing in sustainable high-density developments, parametric facade systems, and biophilic residential design with over a decade of practice across Asia and Europe.',
  'Every project begins with rigorous site analysis, spatial prototyping, and parametric material studies to create spaces that honor local heritage while projecting forward into sustainable futures.',
  '',
  '/hero/hero_arch_interior.png',
  'Prashant Roy',
  'Principal Architect & Urbanist',
  'New Delhi, India',
  'contact@prashantroy.arch',
  'Principal Architect & Urbanist',
  '+91 98765 43210',
  '',
  true, true, true,
  'About Prashant Roy | Principal Architect & Urbanist',
  'Learn about Prashant Roy — Principal Architect, Urban Designer, Master Planner, and BIM Specialist with over a decade of practice across Asia and Europe.'
);

-- 4. Seed Contact Page
INSERT INTO public.contact_page (
  id, section_label, page_title, page_subtitle, studio_name, address, email, phone, office_hours,
  social_linkedin, social_instagram, social_behance, social_facebook, social_twitter, social_youtube,
  show_linkedin, show_instagram, show_behance, show_facebook, show_twitter, show_youtube,
  form_title, form_button_text, project_categories, map_embed_url,
  show_contact_card, show_contact_form, show_google_map, show_social_links, meta_title, meta_description
) VALUES (
  'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380a44',
  '06 / CONSULTATION',
  'Contact Studio',
  'Inquire about bespoke architectural commissions, master planning proposals, or press details.',
  'Prashant Roy Architects & Urbanists',
  'New Delhi, India',
  'contact@prashantroy.arch',
  '+91 98765 43210',
  '',
  'https://linkedin.com/in/prashantroy-arch',
  'https://instagram.com/prashantroy.studio',
  'https://behance.net/prashantroy',
  '', '', '',
  true, true, true, false, false, false,
  '',
  'Submit Project Brief',
  '["Luxury Residential Estate", "Commercial & Office Tower", "Civic & Cultural Masterplan", "Interior Architecture"]'::jsonb,
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192706!2d77.06889754725782!3d28.52758200617636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  true, true, true, true,
  'Contact | Prashant Roy Architects & Urbanists',
  'Get in touch with Prashant Roy Architects for bespoke architectural commissions, master planning proposals, or press inquiries.'
);

-- 5. Seed Hero Media
INSERT INTO public.hero_media (id, type, url, poster, title, subtitle, duration, display_order) VALUES
  ('hm-1', 'image', '/hero/hero_arch_villa.png', '', 'Obsidian Cantilever Villa', 'Gurugram, NCR — 2024', 7, 1),
  ('hm-2', 'video', 'https://assets.mixkit.co/videos/preview/mixkit-modern-building-with-glass-windows-41551-large.mp4', '/hero/hero_arch_tower.png', 'Nexus Innovation Hub', 'Bengaluru, Karnataka — 2023', 8, 2),
  ('hm-3', 'image', '/hero/hero_arch_pavilion.png', '', 'Saraswati Riverfront Pavilion', 'Kurukshetra, Haryana — 2025', 7, 3),
  ('hm-4', 'image', '/hero/hero_arch_interior.png', '', 'Double-Height Concrete Residence', 'New Delhi — 2025', 7, 4),
  ('hm-5', 'video', 'https://assets.mixkit.co/videos/preview/mixkit-sun-shining-through-the-window-of-a-modern-room-41549-large.mp4', '/hero/hero_arch_interior.png', 'Biophilic Sky Gardens', 'Commercial Towers & Sustainable Louvers', 8, 5),
  ('hm-6', 'image', '/hero/hero_arch_tower.png', '', 'IGBC Platinum Glass Facade', 'Bengaluru, Karnataka — 2023', 7, 6),
  ('hm-7', 'image', '/hero/hero_arch_parametric.png', '', 'Parametric Cultural Museum', 'Design Concept Render & Computational Detailing', 7, 7),
  ('hm-8', 'image', '/hero/hero_arch_cliff.png', '', 'Suspended Cliffside Estate', 'Himachal Pradesh — 2026 Proposal', 7, 8);

-- 6. Seed Projects
INSERT INTO public.projects (id, title, category, location, year, client, description, main_image, gallery, is_featured, is_visible, display_order) VALUES
  ('proj-1', 'Saraswati Riverfront Pavilion', 'Civic & Urban', 'Kurukshetra, Haryana', '2025', 'Urban Development Authority', 'A 4,500 sq.m public riverfront pavilion integrating traditional stepped ghat geometry with climate-resilient tensile parametric shading roofs.', '/hero/hero_arch_pavilion.png', '["/hero/hero_arch_pavilion.png", "/hero/hero_arch_villa.png"]'::jsonb, true, true, 1),
  ('proj-2', 'The Obsidian Cantilever Villa', 'Residential', 'Gurugram, NCR', '2024', 'Private Residence', 'Ultra-modern 8,000 sq.ft private estate featuring a dramatic 12-meter steel cantilever lounge over a sunken reflective pool.', '/hero/hero_arch_villa.png', '["/hero/hero_arch_villa.png"]'::jsonb, true, true, 2),
  ('proj-3', 'Nexus Innovation Hub', 'Commercial', 'Bengaluru, Karnataka', '2023', 'Nexus Tech Parks', 'IGBC Platinum certified 18-story corporate tower with biophilic sky-gardens every three floors and automated kinetic solar louvers.', '/hero/hero_arch_tower.png', '[]'::jsonb, false, true, 3);

-- 7. Seed Experiences
INSERT INTO public.experiences (id, role, firm, location, duration, highlights, is_visible, display_order) VALUES
  ('exp-1', 'Principal Architect & Founder', 'Prashant Roy Studio', 'New Delhi', '2020 - Present', 'Leading a team of 15 architects and urban planners across residential, commercial, and master planning commissions.', true, 1),
  ('exp-2', 'Senior Associate Architect', 'Foster & Partners (Consultant Network)', 'London / Dubai', '2016 - 2020', 'Managed parametric computational facade design for high-rise residential towers and airport terminal expansions.', true, 2),
  ('exp-3', 'Project Architect', 'Morphogenesis Studio', 'New Delhi', '2013 - 2016', 'Designed climate-responsive educational campuses utilizing passive solar cooling and traditional jaali screens.', true, 3);

-- 8. Seed Skills
INSERT INTO public.skills (id, name, category, level, is_visible, display_order) VALUES
  ('skill-1', 'Parametric & Computational Design (Grasshopper / Rhino)', 'Software Proficiency', 'Expert', true, 1),
  ('skill-2', 'Building Information Modeling (Revit BIM Level 2)', 'Software Proficiency', 'Expert', true, 2),
  ('skill-3', 'Passive Climate Architecture & Daylight Analysis', 'Design Expertise', 'Advanced', true, 3),
  ('skill-4', 'Structural Cantilever & High-Density Detailing', 'Engineering & Craftsmanship', 'Expert', true, 4),
  ('skill-5', '3D Visualization (V-Ray, Enscape, Lumion)', 'Software Proficiency', 'Advanced', true, 5);

-- 9. Seed Portfolio PDF
INSERT INTO public.portfolio_pdfs (id, title, subtitle, pdf_url, file_size, updated_at, is_published) VALUES
  ('e0eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'Prashant Roy Architectural Monograph 2025', 'Selected Works, Technical Detailings & Design Philosophy', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '14.2 MB', '2025-06-15', true);

-- 10. Seed Resume PDF
INSERT INTO public.resume_pdfs (id, title, pdf_url, file_size, updated_at) VALUES
  ('f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'Prashant Roy Architect Resume 2025', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '2.4 MB', '2025-06-15');

-- 11. Seed Inquiries
INSERT INTO public.portfolio_inquiries (id, name, email, phone, project_type, budget, message, date, status) VALUES
  ('inq-1', 'Vikramaditya Singhania', 'v.singhania@apexgroup.com', '+91 99100 11223', 'Luxury Residential Estate', '$500k - $1M', 'We are seeking a bespoke architectural design for a 12,000 sq.ft hilltop residence in Himachal Pradesh.', '2026-07-24', 'Unread');

-- 12. Seed Site Settings
INSERT INTO public.site_settings (id, site_title, meta_description, keywords, primary_theme_color) VALUES
  ('10eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'Prashant Roy | Principal Architect Portfolio & Studio', 'Official portfolio and architectural monograph of Prashant Roy. Sustainable luxury estates, civic masterplans, and computational facade design.', 'Architecture, Prashant Roy, Sustainable Design, Parametric Architecture, Luxury Villas, Urbanism', '#f59e0b');

-- 13. Seed Media Assets
INSERT INTO public.media_assets (id, name, type, url, size, date, bucket_id) VALUES
  ('med-1', 'saraswati-pavilion-hero.jpg', 'Image', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', '2.4 MB', '2025-06-10', 'images'),
  ('med-2', 'obsidian-villa-cantilever.jpg', 'Image', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80', '1.8 MB', '2025-06-12', 'images'),
  ('med-3', 'nexus-tower-sky-gardens.jpg', 'Image', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80', '3.1 MB', '2025-06-14', 'images'),
  ('med-4', 'Prashant_Roy_Monograph_2025.pdf', 'Document', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '14.2 MB', '2025-06-15', 'documents');

-- 14. Seed Admin Users
INSERT INTO public.admin_users (id, email, name, role, status, last_login) VALUES
  ('20eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'contact@prashantroy.arch', 'Prashant Roy', 'Super Administrator', 'Active', NOW()),
  ('30eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'studio@prashantroy.arch', 'Studio Manager', 'Editor', 'Active', NOW());
