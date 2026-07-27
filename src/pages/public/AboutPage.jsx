import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Container } from '../../components/ui/Container';

export const AboutPage = () => {
  const { aboutPage, profile } = usePortfolio();

  // Use aboutPage fields with profile fallbacks
  const sectionLabel = aboutPage.sectionLabel || '01 / PROFILE';
  const pageTitle = aboutPage.pageTitle || `About ${profile.name}`;
  const mainHeading = aboutPage.mainHeading || profile.tagline || 'Blending precision engineering, sustainable systems, and human-centric design.';
  const paragraph1 = aboutPage.paragraph1 || profile.bio;
  const paragraph2 = aboutPage.paragraph2 || '';
  const paragraph3 = aboutPage.paragraph3 || '';
  const aboutImage = aboutPage.aboutImage || profile.aboutImage || '/hero/hero_arch_interior.png';
  const cardName = aboutPage.cardName || profile.name;
  const cardDesignation = aboutPage.cardDesignation || profile.title;
  const infoLocation = aboutPage.infoLocation || profile.location;
  const infoEmail = aboutPage.infoEmail || profile.email;
  const infoDesignation = aboutPage.infoDesignation || profile.title;
  const infoPhone = aboutPage.infoPhone || profile.phone;
  const infoWebsite = aboutPage.infoWebsite || '';

  // SEO
  React.useEffect(() => {
    if (aboutPage.metaTitle) document.title = aboutPage.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && aboutPage.metaDescription) metaDesc.setAttribute('content', aboutPage.metaDescription);
  }, [aboutPage.metaTitle, aboutPage.metaDescription]);

  return (
    <div className="pt-32 pb-24 space-y-20 bg-studio-bg transition-colors duration-300">
      <Container className="max-w-6xl">
        {/* Section Header Marker */}
        <div className="border-b border-studio-border pb-8 mb-12">
          <span className="text-xs font-sans font-medium tracking-[0.25em] text-studio-accent uppercase block mb-3">
            {sectionLabel}
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-normal text-studio-text tracking-tight">
            {pageTitle}
          </h1>
        </div>

        {/* Content & Portrait Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Narrative Text */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-normal text-studio-text leading-snug">
              {mainHeading}
            </h2>

            <div className="space-y-6 text-sm font-sans font-light text-studio-subtext leading-relaxed">
              {paragraph1 && <p>{paragraph1}</p>}
              {paragraph2 && <p>{paragraph2}</p>}
              {paragraph3 && <p>{paragraph3}</p>}
            </div>

            {/* Quick Contact Specs */}
            {aboutPage.showContactInfo !== false && (
              <div className="pt-8 border-t border-studio-border grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs font-sans">
                <div>
                  <span className="text-studio-subtext uppercase tracking-wider block mb-1">LOCATION</span>
                  <span className="font-medium text-studio-text">{infoLocation}</span>
                </div>
                <div>
                  <span className="text-studio-subtext uppercase tracking-wider block mb-1">EMAIL</span>
                  <span className="font-medium text-studio-text">{infoEmail}</span>
                </div>
                <div>
                  <span className="text-studio-subtext uppercase tracking-wider block mb-1">DESIGNATION</span>
                  <span className="font-medium text-studio-accent">{infoDesignation}</span>
                </div>
                {infoPhone && (
                  <div>
                    <span className="text-studio-subtext uppercase tracking-wider block mb-1">PHONE</span>
                    <span className="font-medium text-studio-text">{infoPhone}</span>
                  </div>
                )}
                {infoWebsite && (
                  <div>
                    <span className="text-studio-subtext uppercase tracking-wider block mb-1">WEBSITE</span>
                    <span className="font-medium text-studio-text">{infoWebsite}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Portrait Column (Dynamic from CMS) */}
          {aboutPage.showAboutImage !== false && (
            <div className="lg:col-span-5">
              <div className="relative rounded-[12px] overflow-hidden border border-studio-border bg-studio-secondaryBg">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8888880.1_1px,transparent_1px),linear-gradient(to_bottom,#8888880.1_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />

                <img
                  src={aboutImage}
                  alt={cardName}
                  className="relative z-10 w-full aspect-[4/5] object-cover filter grayscale contrast-105 hover:grayscale-0 transition-all duration-700"
                />

                {aboutPage.showProfileCard !== false && (
                  <div className="p-4 bg-studio-card border-t border-studio-border relative z-10 text-center">
                    <span className="font-heading text-lg text-studio-text font-normal block">{cardName}</span>
                    <span className="text-[10px] font-sans text-studio-accent uppercase tracking-[0.2em]">{cardDesignation}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
};
