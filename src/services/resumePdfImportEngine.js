/**
 * Smart Resume PDF Extraction Engine
 * Future-Ready AI/OCR Adapter Interface for Gemini Vision & Supabase Storage
 */

export const extractResumeFromPdf = async (file) => {
  // Simulate AI OCR document parsing delay (1.5 seconds)
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const fileName = file?.name || 'Prashant_Roy_Architect_Resume_2025.pdf';
  const pdfUrl = typeof file === 'string' ? file : URL.createObjectURL(file);
  const fileSizeMb = (file.size ? file.size / (1024 * 1024) : 2.4).toFixed(1) + ' MB';

  return {
    pdfUrl,
    fileName,
    fileSize: fileSizeMb,
    updatedAt: new Date().toISOString().split('T')[0],

    profile: {
      name: 'Prashant Roy',
      title: 'Principal Architect & Urbanist',
      bio: 'Architectural visionary specializing in sustainable high-density developments, parametric facade systems, and biophilic residential design with over a decade of practice across Asia and Europe.',
      email: 'contact@prashantroy.arch',
      phone: '+91 98765 43210',
      location: 'New Delhi, India',
      website: 'https://prashantroy.arch',
      social: {
        linkedin: 'https://linkedin.com/in/prashantroy-arch',
        instagram: 'https://instagram.com/prashantroy.studio',
        behance: 'https://behance.net/prashantroy'
      }
    },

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

    education: [
      { degree: 'Master of Architecture (M.Arch Urbanism)', institute: 'AA School of Architecture, London', year: '2013' },
      { degree: 'Bachelor of Architecture (B.Arch Honors)', institute: 'School of Planning and Architecture, New Delhi', year: '2011' }
    ],

    certifications: [
      'IGBC Accredited Professional (AP)',
      'LEED AP Building Design + Construction (BD+C)',
      'Revit BIM Level 2 Certified Professional'
    ],

    awards: [
      'IIA National Award for Excellence in Architecture 2024',
      'Architectural Digest AD100 Studio Leader 2023'
    ]
  };
};
