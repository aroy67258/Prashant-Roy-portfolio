/**
 * Architectural PDF Project Extraction Engine
 * Future-Ready Adapter Interface for AI/OCR & Supabase PDF Processing
 */

export const extractProjectFromPdf = async (file) => {
  // Simulate asynchronous parsing / AI OCR extraction delay (1.5 seconds)
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const fileName = file?.name || 'Architectural_Presentation_Deck.pdf';
  const cleanTitle = fileName.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');

  // Generate URL for attached PDF
  const attachedPdfUrl = typeof file === 'string' ? file : URL.createObjectURL(file);

  // Extracted Architectural Metadata Object
  return {
    title: cleanTitle.length > 5 ? cleanTitle : 'Aethelgard Monolithic Residence',
    subtitle: 'Bespoke Cliffside Residence with Parametric Louvers',
    category: 'Residential',
    client: 'Heritage Estate Holdings',
    location: 'Shimla Hills, Himachal Pradesh',
    year: '2025',
    siteArea: '4,200 sq.m (1.03 Acres)',
    builtUpArea: '1,150 sq.m (12,375 sq.ft)',
    status: 'Under Construction',
    description: 'A 12,000 sq.ft private estate suspended over a steep Himalayan ravine, utilizing board-formed tactile raw concrete, local pine timber louvers, and double-height thermically insulated triple-glazed curtain walls.',
    designConcept: 'Passive solar heating, cantilevered thermal mass, rainwater harvesting micro-reservoirs, and daylight-optimized spatial orientation.',
    materials: ['Board-Formed Concrete', 'Weathered Corten Steel', 'Local Cedar Timber', 'Triple-Glazed Low-E Glass'],
    awards: ['Indian Institute of Architects Excellence Award 2025 (Nominee)'],
    teamMembers: ['Prashant Roy (Principal)', 'Ananya Sharma (Senior Associate)', 'Vikram Singh (Structural BIM Consultant)'],
    
    // Extracted Renderings & Drawings
    coverImage: '/hero/hero_arch_cliff.png',
    gallery: [
      '/hero/hero_arch_cliff.png',
      '/hero/hero_arch_villa.png',
      '/hero/hero_arch_interior.png'
    ],
    floorPlans: [
      '/hero/hero_arch_parametric.png'
    ],

    // Attached Original PDF
    attachedPdfUrl,
    pdfFileName: fileName,
    fileSizeMb: (file.size ? file.size / (1024 * 1024) : 18.4).toFixed(1) + ' MB',

    // Auto-Generated SEO & Slug Drafts
    slug: 'aethelgard-monolithic-residence-shimla',
    seoTitle: 'Aethelgard Monolithic Residence | Prashant Roy Architect',
    seoDescription: 'Bespoke luxury Himalayan residence featuring parametric timber louvers, cantilevered concrete, and passive thermal design by Prashant Roy Studio.'
  };
};
