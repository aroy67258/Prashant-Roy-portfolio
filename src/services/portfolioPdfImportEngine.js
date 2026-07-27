/**
 * Intelligent Portfolio Monograph PDF Extraction Engine
 * Future-Ready AI/OCR & Supabase PDF Processing Adapter
 */

export const extractPortfolioFromPdf = async (file) => {
  // Simulate AI OCR document analysis delay (1.8 seconds)
  await new Promise((resolve) => setTimeout(resolve, 1800));

  const fileName = file?.name || 'Prashant_Roy_Monograph_2025.pdf';
  const pdfUrl = typeof file === 'string' ? file : URL.createObjectURL(file);
  const fileSizeMb = (file.size ? file.size / (1024 * 1024) : 24.5).toFixed(1) + ' MB';

  return {
    portfolioPdf: {
      title: 'Prashant Roy Architectural Monograph 2025 (Imported)',
      subtitle: 'Comprehensive Selected Works, Computational Research & Urban Masterplans',
      pdfUrl,
      fileSize: fileSizeMb,
      updatedAt: new Date().toISOString().split('T')[0],
      isPublished: false // Draft mode safety default
    },

    profile: {
      name: 'Prashant Roy',
      title: 'Principal Architect & Urbanist',
      tagline: 'Spatial Elegance & Ecological Harmony',
      bio: 'Prashant Roy is a Principal Architect, Urban Designer, Master Planner, and BIM Specialist with over a decade of practice across Asia and Europe. His practice specializes in high-performance residential estates, commercial hubs, and ecological civic master plans.',
      email: 'contact@prashantroy.arch',
      phone: '+91 98765 43210',
      location: 'New Delhi, India',
      social: {
        linkedin: 'https://linkedin.com/in/prashantroy-arch',
        instagram: 'https://instagram.com/prashantroy.studio',
        behance: 'https://behance.net/prashantroy'
      }
    },

    home: {
      heroTagline: 'SPATIAL ELEGANCE meets URBAN HARMONY',
      heroHeadline: 'CRAFTING SUSTAINABLE LANDMARKS & TIMELESS STRUCTURES',
      heroSubheadline: 'Leading architectural design studio focused on luxury residential estates, civic masterplans, and regenerative commercial towers.',
      aboutPreviewTagline: '01 / STUDIO PROFILE',
      aboutPreviewHeadline: 'Bridging technical rigor, environmental context, and spatial elegance.',
      aboutPreviewParagraph1: 'Prashant Roy is a Principal Architect, Urban Designer, Master Planner, and BIM Specialist with over a decade of practice across Asia and Europe. His practice specializes in high-performance residential estates, commercial hubs, and ecological civic master plans.',
      aboutPreviewParagraph2: 'Utilizing state-of-the-art computational modeling, daylight analysis, and climate-responsive detailing, every structure is designed to connect people, nature, and enduring architectural form.',
      aboutPreviewImage: '/hero/hero_arch_interior.png'
    },

    about: {
      content: 'Prashant Roy Studio operates at the intersection of ecological responsiveness, structural elegance, and parametric precision. Founded in 2020, the studio has delivered over 45 high-profile commissions ranging from private mountain retreats to multi-acre civic riverfront master plans.',
      philosophy: 'Architecture must bridge the gap between technical rigor and environmental context. Every structure is a dialogue between human life and natural geometry.',
      mission: 'To create enduring, low-carbon architectural landmarks that elevate public life and harmonize human settlement with surrounding ecosystems.',
      vision: 'Pioneering carbon-neutral high-density urban developments across South Asia by 2030 through advanced computational BIM and biophilic design.'
    },

    projects: [
      {
        id: `imported-proj-1-${Date.now()}`,
        title: 'Saraswati Riverfront Pavilion',
        category: 'Civic & Urban',
        location: 'Kurukshetra, Haryana',
        year: '2025',
        client: 'Urban Development Authority',
        description: 'A 4,500 sq.m public riverfront pavilion integrating traditional stepped ghat geometry with climate-resilient tensile parametric shading roofs.',
        mainImage: '/hero/hero_arch_pavilion.png',
        gallery: ['/hero/hero_arch_pavilion.png', '/hero/hero_arch_villa.png'],
        isFeatured: true,
        isVisible: true
      },
      {
        id: `imported-proj-2-${Date.now()}`,
        title: 'The Obsidian Cantilever Villa',
        category: 'Residential',
        location: 'Gurugram, NCR',
        year: '2024',
        client: 'Private Residence',
        description: 'Ultra-modern 8,000 sq.ft private estate featuring a dramatic 12-meter steel cantilever lounge over a sunken reflective pool.',
        mainImage: '/hero/hero_arch_villa.png',
        gallery: ['/hero/hero_arch_villa.png'],
        isFeatured: true,
        isVisible: true
      }
    ],

    experience: [
      {
        id: `imported-exp-1-${Date.now()}`,
        role: 'Principal Architect & Founder',
        firm: 'Prashant Roy Studio',
        location: 'New Delhi',
        duration: '2020 - Present',
        highlights: 'Leading a team of 15 architects and urban planners across residential, commercial, and master planning commissions.',
        isVisible: true
      },
      {
        id: `imported-exp-2-${Date.now()}`,
        role: 'Senior Associate Architect',
        firm: 'Foster & Partners (Consultant Network)',
        location: 'London / Dubai',
        duration: '2016 - 2020',
        highlights: 'Managed parametric computational facade design for high-rise residential towers.',
        isVisible: true
      }
    ],

    skills: [
      { id: `imported-skill-1-${Date.now()}`, name: 'Parametric & Computational Design (Grasshopper / Rhino)', category: 'Software Proficiency', level: 'Expert', isVisible: true },
      { id: `imported-skill-2-${Date.now()}`, name: 'Building Information Modeling (Revit BIM Level 2)', category: 'Software Proficiency', level: 'Expert', isVisible: true },
      { id: `imported-skill-3-${Date.now()}`, name: 'Passive Climate Architecture & Daylight Analysis', category: 'Design Expertise', level: 'Advanced', isVisible: true }
    ],

    awards: [
      'Indian Institute of Architects Gold Medal (Nominee 2025)',
      'Asia Sustainable Architecture Leadership Award 2024',
      'Architectural Digest AD100 Most Influential Studios 2023'
    ],

    media: [
      '/hero/hero_arch_villa.png',
      '/hero/hero_arch_pavilion.png',
      '/hero/hero_arch_tower.png',
      '/hero/hero_arch_interior.png',
      '/hero/hero_arch_parametric.png',
      '/hero/hero_arch_cliff.png'
    ]
  };
};
