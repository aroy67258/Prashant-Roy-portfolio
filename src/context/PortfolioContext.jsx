import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { sendInquiryNotificationEmails } from '../services/emailService';

const PortfolioContext = createContext(null);

const defaultProfile = {
  name: 'Prashant Roy',
  title: 'Principal Architect & Urbanist',
  tagline: 'SPATIAL ELEGANCE meets URBAN HARMONY',
  bio: 'Architectural visionary specializing in sustainable high-density developments, parametric facade systems, and biophilic residential design with over a decade of practice across Asia and Europe.',
  heroImage: '/hero/hero_arch_villa.png',
  aboutImage: '/hero/hero_arch_interior.png',
  secondaryImage: '/hero/hero_arch_pavilion.png',
  signatureImage: '',
  email: 'contact@prashantroy.arch',
  phone: '+91 98765 43210',
  location: 'New Delhi, India',
  address: 'Studio 402, Architectural Guild Towers, Barakhamba Road, New Delhi 110001',
  social: {
    linkedin: 'https://linkedin.com/in/prashantroy-arch',
    instagram: 'https://instagram.com/prashantroy.studio',
    behance: 'https://behance.net/prashantroy'
  }
};

const defaultHomeContent = {
  heroSmallTagline: 'ARCHITECT | URBAN DESIGNER | MASTER PLANNER | BIM SPECIALIST',
  heroMainHeading: 'Prashant Roy',
  heroDescription: 'Designing places that connect people, nature, and the future.',
  heroButton1Text: 'View Projects',
  heroButton1Link: '/projects',
  heroButton2Text: 'Download Resume',
  heroButton2Link: '',
  heroButton3Text: 'Contact Me',
  heroButton3Link: '/contact',
  heroOverlayOpacity: 55,
  heroHeight: 100,
  heroAutoSlide: true,
  heroSlideDuration: 7,
  heroTransitionSpeed: 1.2,
  heroTagline: 'SPATIAL ELEGANCE meets URBAN HARMONY',
  heroHeadline: 'CRAFTING SUSTAINABLE LANDMARKS & TIMELESS STRUCTURES',
  heroSubheadline: 'Leading architectural design studio focused on luxury residential estates, civic masterplans, and regenerative commercial towers.',
  aboutPreviewTagline: '01 / STUDIO PROFILE',
  aboutPreviewHeadline: 'Bridging technical rigor, environmental context, and spatial elegance.',
  aboutPreviewParagraph1: 'Prashant Roy is a Principal Architect, Urban Designer, Master Planner, and BIM Specialist with over a decade of practice across Asia and Europe. His practice specializes in high-performance residential estates, commercial hubs, and ecological civic master plans.',
  aboutPreviewParagraph2: 'Utilizing state-of-the-art computational modeling, daylight analysis, and climate-responsive detailing, every structure is designed to connect people, nature, and enduring architectural form.',
  aboutPreviewImage: '/hero/hero_arch_interior.png',
  stats: [
    { label: 'Years Experience', value: '12+' },
    { label: 'Completed Projects', value: '45+' },
    { label: 'Design Awards', value: '14' },
    { label: 'Built Area (Sq.Ft)', value: '2.5M+' }
  ],
  philosophyLabel: '03 / DESIGN PHILOSOPHY',
  philosophyQuote: '"Architecture must bridge the gap between technical rigor and environmental context. Every structure is a dialogue between human life and natural geometry."',
  philosophyAuthor: 'Prashant Roy',
  philosophyDesignation: 'Principal Architect',
  philosophyVisible: true
};

const defaultAboutPage = {
  sectionLabel: '01 / PROFILE',
  pageTitle: 'About Prashant Roy',
  mainHeading: 'Blending precision engineering, sustainable systems, and human-centric design.',
  paragraph1: 'Architectural visionary specializing in sustainable high-density developments, parametric facade systems, and biophilic residential design with over a decade of practice across Asia and Europe.',
  paragraph2: 'Every project begins with rigorous site analysis, spatial prototyping, and parametric material studies to create spaces that honor local heritage while projecting forward into sustainable futures.',
  paragraph3: '',
  aboutImage: '/hero/hero_arch_interior.png',
  cardName: 'Prashant Roy',
  cardDesignation: 'Principal Architect & Urbanist',
  infoLocation: 'New Delhi, India',
  infoEmail: 'contact@prashantroy.arch',
  infoDesignation: 'Principal Architect & Urbanist',
  infoPhone: '+91 98765 43210',
  infoWebsite: '',
  showAboutImage: true,
  showProfileCard: true,
  showContactInfo: true,
  metaTitle: 'About Prashant Roy | Principal Architect & Urbanist',
  metaDescription: 'Learn about Prashant Roy — Principal Architect, Urban Designer, Master Planner, and BIM Specialist with over a decade of practice across Asia and Europe.'
};

const defaultContactPage = {
  sectionLabel: '06 / CONSULTATION',
  pageTitle: 'Contact Studio',
  pageSubtitle: 'Inquire about bespoke architectural commissions, master planning proposals, or press details.',
  studioName: 'Prashant Roy Architects & Urbanists',
  address: 'New Delhi, India',
  email: 'contact@prashantroy.arch',
  phone: '+91 98765 43210',
  officeHours: '',
  socialLinkedin: 'https://linkedin.com/in/prashantroy-arch',
  socialInstagram: 'https://instagram.com/prashantroy.studio',
  socialBehance: 'https://behance.net/prashantroy',
  socialFacebook: '',
  socialTwitter: '',
  socialYoutube: '',
  showLinkedin: true,
  showInstagram: true,
  showBehance: true,
  showFacebook: false,
  showTwitter: false,
  showYoutube: false,
  formTitle: '',
  formButtonText: 'Submit Project Brief',
  projectCategories: [
    'Luxury Residential Estate',
    'Commercial & Office Tower',
    'Civic & Cultural Masterplan',
    'Interior Architecture'
  ],
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192706!2d77.06889754725782!3d28.52758200617636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  showContactCard: true,
  showContactForm: true,
  showGoogleMap: true,
  showSocialLinks: true,
  metaTitle: 'Contact | Prashant Roy Architects & Urbanists',
  metaDescription: 'Get in touch with Prashant Roy Architects for bespoke architectural commissions, master planning proposals, or press inquiries.'
};

const defaultHeroMedia = [
  { id: 'hm-1', type: 'image', url: '/hero/hero_arch_villa.png', title: 'Obsidian Cantilever Villa', subtitle: 'Gurugram, NCR — 2024', duration: 7 },
  { id: 'hm-2', type: 'video', url: 'https://assets.mixkit.co/videos/preview/mixkit-modern-building-with-glass-windows-41551-large.mp4', poster: '/hero/hero_arch_tower.png', title: 'Nexus Innovation Hub', subtitle: 'Bengaluru, Karnataka — 2023', duration: 8 },
  { id: 'hm-3', type: 'image', url: '/hero/hero_arch_pavilion.png', title: 'Saraswati Riverfront Pavilion', subtitle: 'Kurukshetra, Haryana — 2025', duration: 7 }
];

const defaultProjects = [
  { id: 'proj-1', title: 'Saraswati Riverfront Pavilion', category: 'Civic & Urban', location: 'Kurukshetra, Haryana', year: '2025', client: 'Urban Development Authority', description: 'A 4,500 sq.m public riverfront pavilion integrating traditional stepped ghat geometry with climate-resilient tensile parametric shading roofs.', mainImage: '/hero/hero_arch_pavilion.png', gallery: ['/hero/hero_arch_pavilion.png', '/hero/hero_arch_villa.png'], isFeatured: true, isVisible: true, order: 1 },
  { id: 'proj-2', title: 'The Obsidian Cantilever Villa', category: 'Residential', location: 'Gurugram, NCR', year: '2024', client: 'Private Residence', description: 'Ultra-modern 8,000 sq.ft private estate featuring a dramatic 12-meter steel cantilever lounge over a sunken reflective pool.', mainImage: '/hero/hero_arch_villa.png', gallery: ['/hero/hero_arch_villa.png'], isFeatured: true, isVisible: true, order: 2 },
  { id: 'proj-3', title: 'Nexus Innovation Hub', category: 'Commercial', location: 'Bengaluru, Karnataka', year: '2023', client: 'Nexus Tech Parks', description: 'IGBC Platinum certified 18-story corporate tower with biophilic sky-gardens every three floors and automated kinetic solar louvers.', mainImage: '/hero/hero_arch_tower.png', gallery: [], isFeatured: false, isVisible: true, order: 3 }
];

const defaultExperience = [
  { id: 'exp-1', role: 'Principal Architect & Founder', firm: 'Prashant Roy Studio', location: 'New Delhi', duration: '2020 - Present', highlights: 'Leading a team of 15 architects and urban planners across residential, commercial, and master planning commissions.', isVisible: true, order: 1 },
  { id: 'exp-2', role: 'Senior Associate Architect', firm: 'Foster & Partners (Consultant Network)', location: 'London / Dubai', duration: '2016 - 2020', highlights: 'Managed parametric computational facade design for high-rise residential towers and airport terminal expansions.', isVisible: true, order: 2 },
  { id: 'exp-3', role: 'Project Architect', firm: 'Morphogenesis Studio', location: 'New Delhi', duration: '2013 - 2016', highlights: 'Designed climate-responsive educational campuses utilizing passive solar cooling and traditional jaali screens.', isVisible: true, order: 3 }
];

const defaultSkills = [
  { id: 'skill-1', name: 'Parametric & Computational Design (Grasshopper / Rhino)', category: 'Software Proficiency', level: 'Expert', isVisible: true, order: 1 },
  { id: 'skill-2', name: 'Building Information Modeling (Revit BIM Level 2)', category: 'Software Proficiency', level: 'Expert', isVisible: true, order: 2 },
  { id: 'skill-3', name: 'Passive Climate Architecture & Daylight Analysis', category: 'Design Expertise', level: 'Advanced', isVisible: true, order: 3 },
  { id: 'skill-4', name: 'Structural Cantilever & High-Density Detailing', category: 'Engineering & Craftsmanship', level: 'Expert', isVisible: true, order: 4 },
  { id: 'skill-5', name: '3D Visualization (V-Ray, Enscape, Lumion)', category: 'Software Proficiency', level: 'Advanced', isVisible: true, order: 5 }
];

const defaultPortfolioPdfs = [];

const defaultResumePdf = {
  title: 'Prashant Roy Architect Resume 2025',
  pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
  fileSize: '2.4 MB',
  updatedAt: '2025-06-15'
};

const defaultInquiries = [];

const defaultSiteSettings = {
  siteTitle: 'Prashant Roy | Principal Architect Portfolio & Studio',
  metaDescription: 'Official portfolio and architectural monograph of Prashant Roy. Sustainable luxury estates, civic masterplans, and computational facade design.',
  keywords: 'Architecture, Prashant Roy, Sustainable Design, Parametric Architecture, Luxury Villas, Urbanism',
  primaryThemeColor: '#f59e0b'
};

export const PortfolioProvider = ({ children }) => {
  const [profile, setProfileState] = useState(defaultProfile);
  const [homeContent, setHomeContentState] = useState(defaultHomeContent);
  const [heroMedia, setHeroMediaState] = useState(defaultHeroMedia);
  const [projects, setProjectsState] = useState(defaultProjects);
  const [experience, setExperienceState] = useState(defaultExperience);
  const [skills, setSkillsState] = useState(defaultSkills);
  const [portfolioPdfs, setPortfolioPdfsState] = useState(defaultPortfolioPdfs);
  const [resumePdf, setResumePdfState] = useState(defaultResumePdf);
  const [inquiries, setInquiriesState] = useState(defaultInquiries);
  const [siteSettings, setSiteSettingsState] = useState(defaultSiteSettings);
  const [aboutPage, setAboutPageState] = useState(defaultAboutPage);
  const [contactPage, setContactPageState] = useState(defaultContactPage);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch initial state from Supabase Database on Mount
  useEffect(() => {
    let isMounted = true;

    async function loadBackendData() {
      if (!isSupabaseConfigured) {
        setIsLoading(false);
        return;
      }

      try {
        // Fetch Profile
        const { data: profileRes } = await supabase.from('profiles').select('*').single();
        if (profileRes && isMounted) {
          setProfileState({
            name: profileRes.name,
            title: profileRes.title,
            tagline: profileRes.tagline,
            bio: profileRes.bio,
            heroImage: profileRes.hero_image,
            aboutImage: profileRes.about_image,
            secondaryImage: profileRes.secondary_image,
            signatureImage: profileRes.signature_image,
            email: profileRes.email,
            phone: profileRes.phone,
            location: profileRes.location,
            address: profileRes.address,
            social: profileRes.social || defaultProfile.social
          });
        }

        // Fetch Home Content
        const { data: homeRes } = await supabase.from('home_content').select('*').single();
        if (homeRes && isMounted) {
          setHomeContentState({
            heroSmallTagline: homeRes.hero_small_tagline,
            heroMainHeading: homeRes.hero_main_heading,
            heroDescription: homeRes.hero_description,
            heroButton1Text: homeRes.hero_button1_text,
            heroButton1Link: homeRes.hero_button1_link,
            heroButton2Text: homeRes.hero_button2_text,
            heroButton2Link: homeRes.hero_button2_link,
            heroButton3Text: homeRes.hero_button3_text,
            heroButton3Link: homeRes.hero_button3_link,
            heroOverlayOpacity: Number(homeRes.hero_overlay_opacity),
            heroHeight: Number(homeRes.hero_height),
            heroAutoSlide: Boolean(homeRes.hero_auto_slide),
            heroSlideDuration: Number(homeRes.hero_slide_duration),
            heroTransitionSpeed: Number(homeRes.hero_transition_speed),
            heroTagline: homeRes.hero_tagline,
            heroHeadline: homeRes.hero_headline,
            heroSubheadline: homeRes.hero_subheadline,
            aboutPreviewTagline: homeRes.about_preview_tagline,
            aboutPreviewHeadline: homeRes.about_preview_headline,
            aboutPreviewParagraph1: homeRes.about_preview_paragraph1,
            aboutPreviewParagraph2: homeRes.about_preview_paragraph2,
            aboutPreviewImage: homeRes.about_preview_image,
            stats: homeRes.stats || defaultHomeContent.stats,
            philosophyLabel: homeRes.philosophy_label,
            philosophyQuote: homeRes.philosophy_quote,
            philosophyAuthor: homeRes.philosophy_author,
            philosophyDesignation: homeRes.philosophy_designation,
            philosophyVisible: Boolean(homeRes.philosophy_visible)
          });
        }

        // Fetch About Page
        const { data: aboutRes } = await supabase.from('about_page').select('*').single();
        if (aboutRes && isMounted) {
          setAboutPageState({
            sectionLabel: aboutRes.section_label,
            pageTitle: aboutRes.page_title,
            mainHeading: aboutRes.main_heading,
            paragraph1: aboutRes.paragraph1,
            paragraph2: aboutRes.paragraph2,
            paragraph3: aboutRes.paragraph3,
            aboutImage: aboutRes.about_image,
            cardName: aboutRes.card_name,
            cardDesignation: aboutRes.card_designation,
            infoLocation: aboutRes.info_location,
            infoEmail: aboutRes.info_email,
            infoDesignation: aboutRes.info_designation,
            infoPhone: aboutRes.info_phone,
            infoWebsite: aboutRes.info_website,
            showAboutImage: Boolean(aboutRes.show_about_image),
            showProfileCard: Boolean(aboutRes.show_profile_card),
            showContactInfo: Boolean(aboutRes.show_contact_info),
            metaTitle: aboutRes.meta_title,
            metaDescription: aboutRes.meta_description
          });
        }

        // Fetch Contact Page
        const { data: contactRes } = await supabase.from('contact_page').select('*').single();
        if (contactRes && isMounted) {
          setContactPageState({
            sectionLabel: contactRes.section_label,
            pageTitle: contactRes.page_title,
            pageSubtitle: contactRes.page_subtitle,
            studioName: contactRes.studio_name,
            address: contactRes.address,
            email: contactRes.email,
            phone: contactRes.phone,
            officeHours: contactRes.office_hours,
            socialLinkedin: contactRes.social_linkedin,
            socialInstagram: contactRes.social_instagram,
            socialBehance: contactRes.social_behance,
            socialFacebook: contactRes.social_facebook,
            socialTwitter: contactRes.social_twitter,
            socialYoutube: contactRes.social_youtube,
            showLinkedin: Boolean(contactRes.show_linkedin),
            showInstagram: Boolean(contactRes.show_instagram),
            showBehance: Boolean(contactRes.show_behance),
            showFacebook: Boolean(contactRes.show_facebook),
            showTwitter: Boolean(contactRes.show_twitter),
            showYoutube: Boolean(contactRes.show_youtube),
            formTitle: contactRes.form_title,
            formButtonText: contactRes.form_button_text,
            projectCategories: contactRes.project_categories || defaultContactPage.projectCategories,
            mapEmbedUrl: contactRes.map_embed_url,
            showContactCard: Boolean(contactRes.show_contact_card),
            showContactForm: Boolean(contactRes.show_contact_form),
            showGoogleMap: Boolean(contactRes.show_google_map),
            showSocialLinks: Boolean(contactRes.show_social_links),
            metaTitle: contactRes.meta_title,
            metaDescription: contactRes.meta_description
          });
        }

        // Fetch Hero Media
        const { data: heroMediaRes, error: heroErr } = await supabase.from('hero_media').select('*').order('display_order');
        if (heroErr) console.error('[Supabase Fetch Error] hero_media:', heroErr);
        if (heroMediaRes && isMounted) {
          setHeroMediaState(heroMediaRes);
        }

        // Fetch Projects
        const { data: projectsRes, error: projErr } = await supabase.from('projects').select('*').order('display_order');
        if (projErr) console.error('[Supabase Fetch Error] projects:', projErr);
        if (projectsRes && isMounted) {
          setProjectsState(
            projectsRes.map((p) => ({
              id: p.id,
              title: p.title,
              subtitle: p.subtitle || '',
              category: p.category,
              location: p.location,
              year: p.year,
              client: p.client,
              status: p.status || 'Completed',
              siteArea: p.site_area || '',
              builtUpArea: p.built_up_area || '',
              budget: p.budget || '',
              description: p.description,
              mainImage: p.main_image,
              heroVideoUrl: p.hero_video_url || '',
              gallery: p.gallery || [],
              videos: p.videos || [],
              projectBook: p.project_book || {},
              drawings: p.drawings || {},
              details: p.details || {},
              timeline: p.timeline || {},
              awards: p.awards || [],
              seo: p.seo || {},
              settings: p.settings || {},
              isFeatured: Boolean(p.is_featured),
              isVisible: Boolean(p.is_visible),
              order: Number(p.display_order)
            }))
          );
        }

        // Fetch Experiences
        const { data: expRes, error: expErr } = await supabase.from('experiences').select('*').order('display_order');
        if (expErr) console.error('[Supabase Fetch Error] experiences:', expErr);
        if (expRes && isMounted) {
          setExperienceState(
            expRes.map((e) => ({
              id: e.id,
              role: e.role,
              firm: e.firm,
              location: e.location,
              duration: e.duration,
              highlights: e.highlights,
              companyLogo: e.company_logo || '',
              isVisible: Boolean(e.is_visible),
              order: Number(e.display_order)
            }))
          );
        }

        // Fetch Skills
        const { data: skillsRes, error: skillErr } = await supabase.from('skills').select('*').order('display_order');
        if (skillErr) console.error('[Supabase Fetch Error] skills:', skillErr);
        if (skillsRes && isMounted) {
          setSkillsState(
            skillsRes.map((s) => ({
              id: s.id,
              name: s.name,
              category: s.category,
              level: s.level,
              icon: s.icon || '',
              isVisible: Boolean(s.is_visible),
              order: Number(s.display_order)
            }))
          );
        }

        // Fetch Portfolio PDFs
        await fetchPortfolioPdfs();

        // Fetch Resume PDF
        const { data: resumeRes } = await supabase.from('resume_pdfs').select('*').single();
        if (resumeRes && isMounted) {
          setResumePdfState({
            title: resumeRes.title,
            pdfUrl: resumeRes.pdf_url,
            fileSize: resumeRes.file_size,
            updatedAt: resumeRes.updated_at
          });
        }

        // Fetch Inquiries
        const { data: inqRes } = await supabase.from('portfolio_inquiries').select('*').order('created_at', { ascending: false });
        if (inqRes && isMounted) {
          setInquiriesState(
            inqRes.map((i) => ({
              id: i.id,
              name: i.name,
              email: i.email,
              phone: i.phone,
              projectType: i.project_type,
              budget: i.budget,
              message: i.message,
              date: i.date,
              status: i.status
            }))
          );
        }

        // Fetch Site Settings
        const { data: siteRes } = await supabase.from('site_settings').select('*').single();
        if (siteRes && isMounted) {
          setSiteSettingsState({
            siteTitle: siteRes.site_title,
            metaDescription: siteRes.meta_description,
            keywords: siteRes.keywords,
            primaryThemeColor: siteRes.primary_theme_color
          });
        }
      } catch (err) {
        console.error('[Supabase Fetch Error]', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadBackendData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Syncing Setters with Supabase   // Profiles
  const setProfile = async (data) => {
    setProfileState(data);
    if (!isSupabaseConfigured) return;

    const { error } = await supabase.from('profiles').upsert({
      id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
      name: data.name,
      title: data.title,
      tagline: data.tagline,
      bio: data.bio,
      hero_image: data.heroImage,
      about_image: data.aboutImage,
      secondary_image: data.secondaryImage,
      signature_image: data.signatureImage,
      email: data.email,
      phone: data.phone,
      location: data.location,
      address: data.address,
      social: data.social,
      updated_at: new Date().toISOString()
    });

    if (error) {
      console.error('[Profiles DB Error]', error);
      throw new Error(`Profile update failed: ${error.message}`);
    }
  };

  const setHomeContent = async (data) => {
    setHomeContentState(data);
    if (!isSupabaseConfigured) return;

    const { error } = await supabase.from('home_content').upsert({
      id: 'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
      hero_small_tagline: data.heroSmallTagline,
      hero_main_heading: data.heroMainHeading,
      hero_description: data.heroDescription,
      hero_button1_text: data.heroButton1Text,
      hero_button1_link: data.heroButton1Link,
      hero_button2_text: data.heroButton2Text,
      hero_button2_link: data.heroButton2Link,
      hero_button3_text: data.heroButton3Text,
      hero_button3_link: data.heroButton3Link,
      hero_overlay_opacity: data.heroOverlayOpacity,
      hero_height: data.heroHeight,
      hero_auto_slide: data.heroAutoSlide,
      hero_slide_duration: data.heroSlideDuration,
      hero_transition_speed: data.heroTransitionSpeed,
      hero_tagline: data.heroTagline,
      hero_headline: data.heroHeadline,
      hero_subheadline: data.heroSubheadline,
      about_preview_tagline: data.aboutPreviewTagline,
      about_preview_headline: data.aboutPreviewHeadline,
      about_preview_paragraph1: data.aboutPreviewParagraph1,
      about_preview_paragraph2: data.aboutPreviewParagraph2,
      about_preview_image: data.aboutPreviewImage,
      stats: data.stats,
      philosophy_label: data.philosophyLabel,
      philosophy_quote: data.philosophyQuote,
      philosophy_author: data.philosophyAuthor,
      philosophy_designation: data.philosophyDesignation,
      philosophy_visible: data.philosophyVisible,
      updated_at: new Date().toISOString()
    });

    if (error) {
      console.error('[Home Content DB Error]', error);
      throw new Error(`Home content save failed: ${error.message}`);
    }
  };

  const setAboutPage = async (data) => {
    setAboutPageState(data);
    if (!isSupabaseConfigured) return;

    const { error } = await supabase.from('about_page').upsert({
      id: 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a33',
      section_label: data.sectionLabel,
      page_title: data.pageTitle,
      main_heading: data.mainHeading,
      paragraph1: data.paragraph1,
      paragraph2: data.paragraph2,
      paragraph3: data.paragraph3,
      about_image: data.aboutImage,
      card_name: data.cardName,
      card_designation: data.cardDesignation,
      info_location: data.infoLocation,
      info_email: data.infoEmail,
      info_designation: data.infoDesignation,
      info_phone: data.infoPhone,
      info_website: data.infoWebsite,
      show_about_image: data.showAboutImage,
      show_profile_card: data.showProfileCard,
      show_contact_info: data.showContactInfo,
      meta_title: data.metaTitle,
      meta_description: data.metaDescription,
      updated_at: new Date().toISOString()
    });

    if (error) {
      console.error('[About Page DB Error]', error);
      throw new Error(`About page save failed: ${error.message}`);
    }
  };

  const setContactPage = async (data) => {
    setContactPageState(data);
    if (!isSupabaseConfigured) return;

    const { error } = await supabase.from('contact_page').upsert({
      id: 'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380a44',
      section_label: data.sectionLabel,
      page_title: data.pageTitle,
      page_subtitle: data.pageSubtitle,
      studio_name: data.studioName,
      address: data.address,
      email: data.email,
      phone: data.phone,
      office_hours: data.officeHours,
      social_linkedin: data.socialLinkedin,
      social_instagram: data.socialInstagram,
      social_behance: data.socialBehance,
      social_facebook: data.socialFacebook,
      social_twitter: data.socialTwitter,
      social_youtube: data.socialYoutube,
      show_linkedin: data.showLinkedin,
      show_instagram: data.showInstagram,
      show_behance: data.showBehance,
      show_facebook: data.showFacebook,
      show_twitter: data.showTwitter,
      show_youtube: data.showYoutube,
      form_title: data.formTitle,
      form_button_text: data.formButtonText,
      project_categories: data.projectCategories,
      map_embed_url: data.mapEmbedUrl,
      show_contact_card: data.showContactCard,
      show_contact_form: data.showContactForm,
      show_google_map: data.showGoogleMap,
      show_social_links: data.showSocialLinks,
      meta_title: data.metaTitle,
      meta_description: data.metaDescription,
      updated_at: new Date().toISOString()
    });

    if (error) {
      console.error('[Contact Page DB Error]', error);
      throw new Error(`Contact page save failed: ${error.message}`);
    }
  };

  const setHeroMedia = async (data) => {
    setHeroMediaState(data);
    if (!isSupabaseConfigured) return;

    // Detect and delete items from DB that are no longer in data list
    const { data: existing } = await supabase.from('hero_media').select('id');
    if (existing && existing.length > 0) {
      const currentIds = data.map((d) => d.id);
      const toDelete = existing.map((x) => x.id).filter((id) => !currentIds.includes(id));
      if (toDelete.length > 0) {
        const { error: delErr } = await supabase.from('hero_media').delete().in('id', toDelete);
        if (delErr) {
          console.error('[Hero Media Delete Error]', delErr);
          throw new Error(`Failed to remove deleted hero media: ${delErr.message}`);
        }
      }
    }

    // Upsert remaining hero media list
    for (let i = 0; i < data.length; i++) {
      const item = data[i];
      const { error } = await supabase.from('hero_media').upsert({
        id: item.id,
        type: item.type,
        url: item.url,
        poster: item.poster || '',
        title: item.title,
        subtitle: item.subtitle,
        duration: item.duration,
        display_order: i + 1
      });

      if (error) {
        console.error('[Hero Media Upsert Error]', error);
        throw new Error(`Hero media save failed: ${error.message}`);
      }
    }
  };

  const setProjects = async (data) => {
    setProjectsState(data);
    if (!isSupabaseConfigured) return;

    // Detect and delete items from DB that are no longer in data list
    const { data: existing } = await supabase.from('projects').select('id');
    if (existing && existing.length > 0) {
      const currentIds = data.map((d) => d.id);
      const toDelete = existing.map((x) => x.id).filter((id) => !currentIds.includes(id));
      if (toDelete.length > 0) {
        const { error: delErr } = await supabase.from('projects').delete().in('id', toDelete);
        if (delErr) {
          console.error('[Projects Delete Error]', delErr);
          throw new Error(`Failed to remove deleted projects: ${delErr.message}`);
        }
      }
    }

    for (let i = 0; i < data.length; i++) {
      const p = data[i];
      const { error } = await supabase.from('projects').upsert({
        id: p.id,
        title: p.title,
        subtitle: p.subtitle || '',
        category: p.category,
        location: p.location,
        year: p.year,
        client: p.client,
        status: p.status || 'Completed',
        site_area: p.siteArea || '',
        built_up_area: p.builtUpArea || '',
        budget: p.budget || '',
        description: p.description,
        main_image: p.mainImage,
        hero_video_url: p.heroVideoUrl || '',
        gallery: p.gallery || [],
        videos: p.videos || [],
        project_book: p.projectBook || {},
        drawings: p.drawings || {},
        details: p.details || {},
        timeline: p.timeline || {},
        awards: p.awards || [],
        seo: p.seo || {},
        settings: p.settings || {},
        is_featured: p.isFeatured,
        is_visible: p.isVisible,
        display_order: i + 1,
        updated_at: new Date().toISOString()
      });

      if (error) {
        console.error('[Set Projects Error]', error);
        throw new Error(`Failed to save project '${p.title}': ${error.message}`);
      }
    }
  };

  const addProject = async (newProj) => {
    const item = {
      ...newProj,
      id: `proj-${Date.now()}`,
      order: projects.length + 1,
      isVisible: newProj.isVisible !== undefined ? newProj.isVisible : true
    };
    const updated = [item, ...projects];
    setProjectsState(updated);

    if (isSupabaseConfigured) {
      const { error } = await supabase.from('projects').insert({
        id: item.id,
        title: item.title,
        subtitle: item.subtitle || '',
        category: item.category,
        location: item.location,
        year: item.year,
        client: item.client,
        status: item.status || 'Completed',
        site_area: item.siteArea || '',
        built_up_area: item.builtUpArea || '',
        budget: item.budget || '',
        description: item.description,
        main_image: item.mainImage,
        hero_video_url: item.heroVideoUrl || '',
        gallery: item.gallery || [],
        videos: item.videos || [],
        project_book: item.projectBook || {},
        drawings: item.drawings || {},
        details: item.details || {},
        timeline: item.timeline || {},
        awards: item.awards || [],
        seo: item.seo || {},
        settings: item.settings || {},
        is_featured: item.isFeatured || false,
        is_visible: item.isVisible,
        display_order: item.order
      });

      if (error) {
        console.error('[Add Project DB Error]', error);
        throw new Error(`Failed to create project: ${error.message}`);
      }
    }
  };

  const updateProject = async (id, updatedFields) => {
    const updated = projects.map((p) => (p.id === id ? { ...p, ...updatedFields } : p));
    setProjectsState(updated);

    if (isSupabaseConfigured) {
      const target = updated.find((p) => p.id === id);
      if (target) {
        const { error } = await supabase.from('projects').update({
          title: target.title,
          subtitle: target.subtitle || '',
          category: target.category,
          location: target.location,
          year: target.year,
          client: target.client,
          status: target.status || 'Completed',
          site_area: target.siteArea || '',
          built_up_area: target.builtUpArea || '',
          budget: target.budget || '',
          description: target.description,
          main_image: target.mainImage,
          hero_video_url: target.heroVideoUrl || '',
          gallery: target.gallery || [],
          videos: target.videos || [],
          project_book: target.projectBook || {},
          drawings: target.drawings || {},
          details: target.details || {},
          timeline: target.timeline || {},
          awards: target.awards || [],
          seo: target.seo || {},
          settings: target.settings || {},
          is_featured: target.isFeatured,
          is_visible: target.isVisible,
          updated_at: new Date().toISOString()
        }).eq('id', id);

        if (error) {
          console.error('[Update Project DB Error]', error);
          throw new Error(`Failed to update project: ${error.message}`);
        }
      }
    }
  };

  const deleteProject = async (id) => {
    const updated = projects.filter((p) => p.id !== id);
    setProjectsState(updated);

    if (isSupabaseConfigured) {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) {
        console.error('[Delete Project DB Error]', error);
        throw new Error(`Failed to delete project: ${error.message}`);
      }
    }
  };

  const toggleProjectVisibility = async (id) => {
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    const newVisibility = !target.isVisible;
    const updated = projects.map((p) => (p.id === id ? { ...p, isVisible: newVisibility } : p));
    setProjectsState(updated);

    if (isSupabaseConfigured) {
      const { error } = await supabase.from('projects').update({ is_visible: newVisibility }).eq('id', id);
      if (error) {
        console.error('[Toggle Project Visibility Error]', error);
        throw new Error(`Failed to update project visibility: ${error.message}`);
      }
    }
  };

  const reorderProjects = async (id, direction) => {
    const idx = projects.findIndex((p) => p.id === id);
    if (idx < 0) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= projects.length) return;
    const arr = [...projects];
    const temp = arr[idx];
    arr[idx] = arr[targetIdx];
    arr[targetIdx] = temp;
    setProjects(arr);
  };

  // Experience CRUD
  const setExperience = async (data) => {
    setExperienceState(data);
    if (!isSupabaseConfigured) return;

    const { data: existing } = await supabase.from('experiences').select('id');
    if (existing && existing.length > 0) {
      const currentIds = data.map((d) => d.id);
      const toDelete = existing.map((x) => x.id).filter((id) => !currentIds.includes(id));
      if (toDelete.length > 0) {
        const { error: delErr } = await supabase.from('experiences').delete().in('id', toDelete);
        if (delErr) {
          console.error('[Experience Delete Error]', delErr);
          throw new Error(`Failed to remove deleted experiences: ${delErr.message}`);
        }
      }
    }

    for (let i = 0; i < data.length; i++) {
      const e = data[i];
      const { error } = await supabase.from('experiences').upsert({
        id: e.id,
        role: e.role,
        firm: e.firm,
        location: e.location,
        duration: e.duration,
        highlights: e.highlights,
        company_logo: e.companyLogo || '',
        is_visible: e.isVisible,
        display_order: i + 1,
        updated_at: new Date().toISOString()
      });

      if (error) {
        console.error('[Set Experience Error]', error);
        throw new Error(`Failed to save experience '${e.role}': ${error.message}`);
      }
    }
  };

  const addExperience = async (newExp) => {
    const item = { ...newExp, id: `exp-${Date.now()}`, order: experience.length + 1, isVisible: true };
    const updated = [item, ...experience];
    setExperienceState(updated);

    if (isSupabaseConfigured) {
      const { error } = await supabase.from('experiences').insert({
        id: item.id,
        role: item.role,
        firm: item.firm,
        location: item.location,
        duration: item.duration,
        highlights: item.highlights,
        company_logo: item.companyLogo || '',
        is_visible: item.isVisible,
        display_order: item.order
      });

      if (error) {
        console.error('[Add Experience DB Error]', error);
        throw new Error(`Failed to add position: ${error.message}`);
      }
    }
  };

  const updateExperience = async (id, fields) => {
    const updated = experience.map((e) => (e.id === id ? { ...e, ...fields } : e));
    setExperienceState(updated);

    if (isSupabaseConfigured) {
      const target = updated.find((e) => e.id === id);
      if (target) {
        const { error } = await supabase.from('experiences').update({
          role: target.role,
          firm: target.firm,
          location: target.location,
          duration: target.duration,
          highlights: target.highlights,
          company_logo: target.companyLogo || '',
          is_visible: target.isVisible,
          updated_at: new Date().toISOString()
        }).eq('id', id);

        if (error) {
          console.error('[Update Experience DB Error]', error);
          throw new Error(`Failed to update position: ${error.message}`);
        }
      }
    }
  };

  const deleteExperience = async (id) => {
    const updated = experience.filter((e) => e.id !== id);
    setExperienceState(updated);

    if (isSupabaseConfigured) {
      const { error } = await supabase.from('experiences').delete().eq('id', id);
      if (error) {
        console.error('[Delete Experience DB Error]', error);
        throw new Error(`Failed to delete position: ${error.message}`);
      }
    }
  };

  const toggleExperienceVisibility = async (id) => {
    const target = experience.find((e) => e.id === id);
    if (!target) return;
    const newVisibility = !target.isVisible;
    const updated = experience.map((e) => (e.id === id ? { ...e, isVisible: newVisibility } : e));
    setExperienceState(updated);

    if (isSupabaseConfigured) {
      const { error } = await supabase.from('experiences').update({ is_visible: newVisibility }).eq('id', id);
      if (error) {
        console.error('[Toggle Experience Visibility Error]', error);
        throw new Error(`Failed to toggle visibility: ${error.message}`);
      }
    }
  };

  // Skills CRUD
  const setSkills = async (data) => {
    setSkillsState(data);
    if (!isSupabaseConfigured) return;

    const { data: existing } = await supabase.from('skills').select('id');
    if (existing && existing.length > 0) {
      const currentIds = data.map((d) => d.id);
      const toDelete = existing.map((x) => x.id).filter((id) => !currentIds.includes(id));
      if (toDelete.length > 0) {
        const { error: delErr } = await supabase.from('skills').delete().in('id', toDelete);
        if (delErr) {
          console.error('[Skills Delete Error]', delErr);
          throw new Error(`Failed to remove deleted skills: ${delErr.message}`);
        }
      }
    }

    for (let i = 0; i < data.length; i++) {
      const s = data[i];
      const { error } = await supabase.from('skills').upsert({
        id: s.id,
        name: s.name,
        category: s.category,
        level: s.level,
        icon: s.icon || '',
        is_visible: s.isVisible,
        display_order: i + 1,
        updated_at: new Date().toISOString()
      });

      if (error) {
        console.error('[Set Skills Error]', error);
        throw new Error(`Failed to save skill '${s.name}': ${error.message}`);
      }
    }
  };

  const addSkill = async (newSkill) => {
    const item = { ...newSkill, id: `skill-${Date.now()}`, order: skills.length + 1, isVisible: true };
    const updated = [item, ...skills];
    setSkillsState(updated);

    if (isSupabaseConfigured) {
      const { error } = await supabase.from('skills').insert({
        id: item.id,
        name: item.name,
        category: item.category,
        level: item.level,
        icon: item.icon || '',
        is_visible: item.isVisible,
        display_order: item.order
      });

      if (error) {
        console.error('[Add Skill DB Error]', error);
        throw new Error(`Failed to add skill: ${error.message}`);
      }
    }
  };

  const updateSkill = async (id, fields) => {
    const updated = skills.map((s) => (s.id === id ? { ...s, ...fields } : s));
    setSkillsState(updated);

    if (isSupabaseConfigured) {
      const target = updated.find((s) => s.id === id);
      if (target) {
        const { error } = await supabase.from('skills').update({
          name: target.name,
          category: target.category,
          level: target.level,
          icon: target.icon || '',
          is_visible: target.isVisible,
          updated_at: new Date().toISOString()
        }).eq('id', id);

        if (error) {
          console.error('[Update Skill DB Error]', error);
          throw new Error(`Failed to update skill: ${error.message}`);
        }
      }
    }
  };

  const deleteSkill = async (id) => {
    const updated = skills.filter((s) => s.id !== id);
    setSkillsState(updated);

    if (isSupabaseConfigured) {
      const { error } = await supabase.from('skills').delete().eq('id', id);
      if (error) {
        console.error('[Delete Skill DB Error]', error);
        throw new Error(`Failed to delete skill: ${error.message}`);
      }
    }
  };

  const toggleSkillVisibility = async (id) => {
    const target = skills.find((s) => s.id === id);
    if (!target) return;
    const newVisibility = !target.isVisible;
    const updated = skills.map((s) => (s.id === id ? { ...s, isVisible: newVisibility } : s));
    setSkillsState(updated);

    if (isSupabaseConfigured) {
      const { error } = await supabase.from('skills').update({ is_visible: newVisibility }).eq('id', id);
      if (error) {
        console.error('[Toggle Skill Visibility Error]', error);
        throw new Error(`Failed to update skill visibility: ${error.message}`);
      }
    }
  };

  // Portfolio PDFs CRUD
  const fetchPortfolioPdfs = async () => {
    if (!isSupabaseConfigured) return [];
    console.log('[Supabase DB] Querying portfolio_pdfs table...');
    const { data: pdfRes, error } = await supabase
      .from('portfolio_pdfs')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      console.error('[Supabase DB Fetch Error] portfolio_pdfs table:', error);
      throw new Error(`Failed to fetch portfolio PDFs from database: ${error.message}`);
    }

    const list = (pdfRes || [])
      .filter((p) => Boolean(p.pdf_url))
      .map((p, idx) => ({
        id: p.id,
        title: p.title || 'Portfolio PDF',
        subtitle: p.subtitle || '',
        pdfUrl: p.pdf_url,
        fileSize: p.file_size || '1.0 MB',
        updatedAt: p.updated_at || (p.created_at ? new Date(p.created_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]),
        order: Number(p.display_order || idx + 1)
      }));

    setPortfolioPdfsState(list);
    console.log('[Supabase DB] Refresh success. Loaded portfolio items count:', list.length);
    return list;
  };

  const setPortfolioPdfs = async (list) => {
    if (isSupabaseConfigured) {
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        const { error } = await supabase.from('portfolio_pdfs').upsert({
          id: p.id,
          title: p.title || 'Portfolio PDF',
          subtitle: p.subtitle || '',
          pdf_url: p.pdfUrl,
          file_size: p.fileSize || '',
          display_order: i + 1,
          updated_at: p.updatedAt || new Date().toISOString().split('T')[0]
        });

        if (error) {
          console.error('[Set Portfolio PDFs DB Error]', error);
          throw new Error(`Database save failed: ${error.message}`);
        }
      }
    }
    setPortfolioPdfsState(list);
  };

  const addPortfolioPdf = async (newPdf) => {
    const generateUUID = () => {
      if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
      return 'f0eebc99-9c0b-4ef8-bb6d-' + Date.now().toString(16).padStart(12, '0');
    };

    const item = {
      ...newPdf,
      id: newPdf.id || generateUUID(),
      title: newPdf.title || 'Portfolio PDF',
      subtitle: newPdf.subtitle || '',
      pdfUrl: newPdf.pdfUrl,
      fileSize: newPdf.fileSize || '1.0 MB',
      order: portfolioPdfs.length + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString().split('T')[0]
    };

    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('portfolio_pdfs')
        .insert({
          id: item.id,
          title: item.title,
          subtitle: item.subtitle,
          pdf_url: item.pdfUrl,
          file_size: item.fileSize,
          display_order: item.order,
          created_at: item.createdAt,
          updated_at: item.updatedAt
        })
        .select();

      if (error) {
        console.error('[Add Portfolio PDF DB Error]', error);
        throw new Error(`Database insert failed: ${error.message}`);
      }

      if (data && data.length > 0) {
        item.id = data[0].id;
        item.pdfUrl = data[0].pdf_url;
      }
    }

    setPortfolioPdfsState((prev) => [...prev, item]);
    return item;
  };

  const updatePortfolioPdf = async (id, fields) => {
    const target = portfolioPdfs.find((p) => p.id === id);
    if (!target) return;

    const updatedItem = {
      ...target,
      ...fields,
      updatedAt: fields.updatedAt || new Date().toISOString().split('T')[0]
    };

    if (isSupabaseConfigured) {
      const { error } = await supabase
        .from('portfolio_pdfs')
        .update({
          title: updatedItem.title,
          subtitle: updatedItem.subtitle || '',
          pdf_url: updatedItem.pdfUrl,
          file_size: updatedItem.fileSize,
          updated_at: updatedItem.updatedAt
        })
        .eq('id', id);

      if (error) {
        console.error('[Update Portfolio PDF DB Error]', error);
        throw new Error(`Database update failed: ${error.message}`);
      }
    }

    setPortfolioPdfsState((prev) => prev.map((p) => (p.id === id ? updatedItem : p)));
  };

  const deletePortfolioPdf = async (id) => {
    const target = portfolioPdfs.find((p) => p.id === id);
    if (!target) return;

    if (isSupabaseConfigured) {
      const { error } = await supabase.from('portfolio_pdfs').delete().eq('id', id);
      if (error) {
        console.error('[Delete Portfolio PDF DB Error]', error);
        throw new Error(`Database delete failed: ${error.message}`);
      }

      if (target.pdfUrl) {
        try {
          const { deleteFileFromStorage } = await import('../lib/supabase');
          const parts = target.pdfUrl.split('/');
          const filename = parts[parts.length - 1];
          if (filename) {
            await deleteFileFromStorage('portfolio-pdfs', filename);
            await deleteFileFromStorage('portfolio', filename);
          }
        } catch (err) {
          console.warn('[Storage Removal Warning]', err);
        }
      }
    }

    setPortfolioPdfsState((prev) => prev.filter((p) => p.id !== id));
  };

  const reorderPortfolioPdfs = async (id, direction) => {
    const idx = portfolioPdfs.findIndex((p) => p.id === id);
    if (idx < 0) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= portfolioPdfs.length) return;
    const arr = [...portfolioPdfs];
    const temp = arr[idx];
    arr[idx] = arr[targetIdx];
    arr[targetIdx] = temp;
    await setPortfolioPdfs(arr);
  };

  const setPortfolioPdf = async (data) => {
    if (data?.id) {
      await updatePortfolioPdf(data.id, data);
    } else if (data?.pdfUrl) {
      await addPortfolioPdf(data);
    }
  };

  // Resume PDF
  const setResumePdf = async (data) => {
    setResumePdfState(data);
    if (!isSupabaseConfigured) return;

    const { error } = await supabase.from('resume_pdfs').upsert({
      id: 'f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a66',
      title: data.title,
      pdf_url: data.pdfUrl,
      file_size: data.fileSize,
      updated_at: data.updatedAt || new Date().toISOString().split('T')[0]
    });

    if (error) {
      console.error('[Resume PDF DB Error]', error);
      throw new Error(`Failed to save resume PDF: ${error.message}`);
    }
  };

  // Inquiries
  const setInquiries = async (data) => {
    setInquiriesState(data);
  };

  const addInquiry = async (inq) => {
    const newId = `inq-${Date.now()}`;
    const currentDate = new Date().toISOString();
    const item = {
      id: newId,
      name: inq.name || '',
      email: inq.email || '',
      phone: inq.phone || '',
      projectType: inq.projectType || 'General Inquiry',
      budget: inq.budget || '',
      message: inq.message || '',
      date: currentDate,
      status: 'Unread'
    };

    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('portfolio_inquiries')
        .insert({
          id: item.id,
          name: item.name,
          email: item.email,
          phone: item.phone,
          project_type: item.projectType,
          budget: item.budget,
          message: item.message,
          date: item.date,
          status: item.status
        })
        .select()
        .single();

      if (!error && data) {
        const supabaseItem = {
          id: data.id,
          name: data.name,
          email: data.email,
          phone: data.phone,
          projectType: data.project_type,
          budget: data.budget,
          message: data.message,
          date: data.date || data.created_at,
          status: data.status
        };
        setInquiriesState((prev) => [supabaseItem, ...prev.filter((i) => i.id !== supabaseItem.id)]);
      } else {
        setInquiriesState((prev) => [item, ...prev]);
      }
    } else {
      setInquiriesState((prev) => [item, ...prev]);
    }

    // Trigger email notification to admin & user confirmation
    sendInquiryNotificationEmails(item);
  };

  const updateInquiryStatus = async (id, status) => {
    const updated = inquiries.map((i) => (i.id === id ? { ...i, status } : i));
    setInquiriesState(updated);

    if (isSupabaseConfigured) {
      await supabase.from('portfolio_inquiries').update({ status }).eq('id', id);
    }
  };

  const deleteInquiry = async (id) => {
    const updated = inquiries.filter((i) => i.id !== id);
    setInquiriesState(updated);

    if (isSupabaseConfigured) {
      await supabase.from('portfolio_inquiries').delete().eq('id', id);
    }
  };

  // Site Settings
  const setSiteSettings = async (data) => {
    setSiteSettingsState(data);
    if (!isSupabaseConfigured) return;

    await supabase.from('site_settings').upsert({
      id: '10eebc99-9c0b-4ef8-bb6d-6bb9bd380a77',
      site_title: data.siteTitle,
      meta_description: data.metaDescription,
      keywords: data.keywords,
      primary_theme_color: data.primaryThemeColor,
      updated_at: new Date().toISOString()
    });
  };

  return (
    <PortfolioContext.Provider
      value={{
        isLoading,
        profile,
        setProfile,
        homeContent,
        setHomeContent,
        heroMedia,
        setHeroMedia,
        projects,
        setProjects,
        addProject,
        updateProject,
        deleteProject,
        toggleProjectVisibility,
        reorderProjects,
        experience,
        setExperience,
        addExperience,
        updateExperience,
        deleteExperience,
        toggleExperienceVisibility,
        skills,
        setSkills,
        addSkill,
        updateSkill,
        deleteSkill,
        portfolioPdfs,
        portfolioPdf: portfolioPdfs[0] || { title: 'Portfolio PDF', pdfUrl: '', fileSize: '', updatedAt: '' },
        fetchPortfolioPdfs,
        setPortfolioPdf,
        setPortfolioPdfs,
        addPortfolioPdf,
        updatePortfolioPdf,
        deletePortfolioPdf,
        reorderPortfolioPdfs,
        resumePdf,
        setResumePdf,
        inquiries,
        setInquiries,
        addInquiry,
        updateInquiryStatus,
        deleteInquiry,
        siteSettings,
        setSiteSettings,
        aboutPage,
        setAboutPage,
        contactPage,
        setContactPage
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
};
