import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';

const BUDGET_OPTIONS = [
  'Less than $50k',
  '$50k – $100k',
  '$100k – $250k',
  '$250k – $500k',
  '$500k – $1M',
  'Above $1M',
  'Prefer not to disclose'
];

export const ContactPage = () => {
  const { contactPage, addInquiry } = usePortfolio();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: contactPage.projectCategories?.[0] || 'Luxury Residential Estate',
    budget: '',
    message: ''
  });

  // SEO
  useEffect(() => {
    if (contactPage.metaTitle) document.title = contactPage.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && contactPage.metaDescription) metaDesc.setAttribute('content', contactPage.metaDescription);
  }, [contactPage.metaTitle, contactPage.metaDescription]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    addInquiry(formData);
    setSubmitted(true);
  };

  // Social links array for dynamic rendering
  const socialLinks = [
    { key: 'linkedin', label: 'LINKEDIN', url: contactPage.socialLinkedin, show: contactPage.showLinkedin },
    { key: 'instagram', label: 'INSTAGRAM', url: contactPage.socialInstagram, show: contactPage.showInstagram },
    { key: 'behance', label: 'BEHANCE', url: contactPage.socialBehance, show: contactPage.showBehance },
    { key: 'facebook', label: 'FACEBOOK', url: contactPage.socialFacebook, show: contactPage.showFacebook },
    { key: 'twitter', label: 'X / TWITTER', url: contactPage.socialTwitter, show: contactPage.showTwitter },
    { key: 'youtube', label: 'YOUTUBE', url: contactPage.socialYoutube, show: contactPage.showYoutube },
  ].filter(s => s.show !== false && s.url);

  return (
    <div className="pt-32 pb-24 space-y-16 bg-studio-bg transition-colors duration-300">
      <Container className="max-w-6xl space-y-12">
        <div className="border-b border-studio-border pb-8 mb-12">
          <span className="text-xs font-sans font-medium tracking-[0.25em] text-studio-accent uppercase block mb-3">
            {contactPage.sectionLabel || '06 / CONSULTATION'}
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-normal text-studio-text">
            {contactPage.pageTitle || 'Contact Studio'}
          </h1>
          {contactPage.pageSubtitle && (
            <p className="text-sm font-sans font-light text-studio-subtext mt-3">
              {contactPage.pageSubtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Studio Contact Details */}
          {contactPage.showContactCard !== false && (
            <div className="lg:col-span-4 bg-studio-secondaryBg border border-studio-border p-8 rounded-[12px] space-y-8">
              <div>
                <h2 className="font-heading text-2xl font-normal text-studio-text mb-2">Studio Location</h2>
                <p className="text-xs font-sans font-light text-studio-subtext leading-relaxed">
                  {contactPage.studioName || 'Prashant Roy Architects & Urbanists'}
                </p>
              </div>

              <div className="space-y-4 text-xs font-sans">
                <div>
                  <span className="text-studio-subtext uppercase tracking-wider block mb-1">ADDRESS</span>
                  <span className="font-medium text-studio-text">{contactPage.address}</span>
                </div>
                <div>
                  <span className="text-studio-subtext uppercase tracking-wider block mb-1">EMAIL INQUIRIES</span>
                  <a href={`mailto:${contactPage.email}`} className="font-medium text-studio-accent hover:underline">
                    {contactPage.email}
                  </a>
                </div>
                <div>
                  <span className="text-studio-subtext uppercase tracking-wider block mb-1">TELEPHONE</span>
                  <span className="font-medium text-studio-text">{contactPage.phone}</span>
                </div>
                {contactPage.officeHours && (
                  <div>
                    <span className="text-studio-subtext uppercase tracking-wider block mb-1">OFFICE HOURS</span>
                    <span className="font-medium text-studio-text">{contactPage.officeHours}</span>
                  </div>
                )}
              </div>

              {/* Social Links */}
              {contactPage.showSocialLinks !== false && socialLinks.length > 0 && (
                <div className="pt-6 border-t border-studio-border space-y-3">
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-studio-subtext block">
                    FOLLOW STUDIO
                  </span>
                  <div className="flex flex-wrap gap-4 text-xs font-sans font-semibold tracking-wider text-studio-text">
                    {socialLinks.map(link => (
                      <a key={link.key} href={link.url} target="_blank" rel="noreferrer" className="hover:text-studio-accent">
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Contact Form */}
          {contactPage.showContactForm !== false && (
            <div className={`${contactPage.showContactCard !== false ? 'lg:col-span-8' : 'lg:col-span-12'} bg-studio-card border border-studio-border p-8 sm:p-12 rounded-[12px] shadow-soft`}>
              {submitted ? (
                <div className="text-center py-16 space-y-4">
                  <h3 className="font-heading text-3xl font-normal text-studio-text">Inquiry Received</h3>
                  <p className="text-xs font-sans text-studio-subtext max-w-md mx-auto leading-relaxed">
                    Thank you for contacting {contactPage.studioName || 'our studio'}. Our team will review your project brief and respond shortly.
                  </p>
                  <Button variant="secondary" size="sm" onClick={() => setSubmitted(false)}>
                    Send Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {contactPage.formTitle && (
                    <h3 className="font-heading text-xl font-normal text-studio-text mb-4">{contactPage.formTitle}</h3>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[11px] font-sans font-medium text-studio-text uppercase tracking-wider block">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Eleanor Vance"
                        className="w-full px-4 py-3 bg-studio-secondaryBg border border-studio-border rounded-[12px] text-xs font-sans text-studio-text focus:outline-none focus:border-studio-accent"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[11px] font-sans font-medium text-studio-text uppercase tracking-wider block">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="eleanor@studio.com"
                        className="w-full px-4 py-3 bg-studio-secondaryBg border border-studio-border rounded-[12px] text-xs font-sans text-studio-text focus:outline-none focus:border-studio-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-[11px] font-sans font-medium text-studio-text uppercase tracking-wider block">
                        PHONE NUMBER
                      </label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 bg-studio-secondaryBg border border-studio-border rounded-[12px] text-xs font-sans text-studio-text focus:outline-none focus:border-studio-accent"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[11px] font-sans font-medium text-studio-text uppercase tracking-wider block">
                        PROJECT CATEGORY
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-4 py-3 bg-studio-secondaryBg border border-studio-border rounded-[12px] text-xs font-sans text-studio-text focus:outline-none focus:border-studio-accent"
                      >
                        {(contactPage.projectCategories || []).map((cat, idx) => (
                          <option key={idx} value={cat} className="bg-studio-card text-studio-text">{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[11px] font-sans font-medium text-studio-text uppercase tracking-wider block">
                        ESTIMATED BUDGET
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 bg-studio-secondaryBg border border-studio-border rounded-[12px] text-xs font-sans text-studio-text focus:outline-none focus:border-studio-accent"
                      >
                        <option value="" className="bg-studio-card text-studio-subtext">Select Estimated Budget</option>
                        {BUDGET_OPTIONS.map((b, idx) => (
                          <option key={idx} value={b} className="bg-studio-card text-studio-text">{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-sans font-medium text-studio-text uppercase tracking-wider block">
                      PROJECT BRIEF & VISION *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe site location, estimated square footage, timeline, and spatial vision..."
                      className="w-full px-4 py-3 bg-studio-secondaryBg border border-studio-border rounded-[12px] text-xs font-sans text-studio-text focus:outline-none focus:border-studio-accent resize-y"
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    {contactPage.formButtonText || 'Submit Project Brief'}
                  </Button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Minimal Google Map Embed Box */}
        {contactPage.showGoogleMap !== false && contactPage.mapEmbedUrl && (
          <div className="mt-12 rounded-[12px] overflow-hidden border border-studio-border aspect-[21/9] bg-studio-secondaryBg">
            <iframe
              src={contactPage.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(1) contrast(1.2)' }}
              allowFullScreen=""
              loading="lazy"
              title="Studio Map Location"
            />
          </div>
        )}
      </Container>
    </div>
  );
};
