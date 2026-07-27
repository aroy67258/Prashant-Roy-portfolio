import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

export const HomePage = () => {
  const { homeContent, projects, resumePdf, profile, heroMedia } = usePortfolio();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [videoError, setVideoError] = useState(false);

  const visibleProjects = projects.filter((p) => p.isVisible);
  const featuredProjects = visibleProjects.filter((p) => p.isFeatured).slice(0, 3);

  // Reset video error state whenever slide index changes
  useEffect(() => {
    setVideoError(false);
  }, [currentSlideIndex]);

  // Auto-advance media slideshow based on duration settings
  useEffect(() => {
    if (!heroMedia || heroMedia.length === 0) return;
    if (homeContent.heroAutoSlide === false) return;
    const activeItem = heroMedia[currentSlideIndex];
    const slideDuration = (homeContent.heroSlideDuration || activeItem?.duration || 7) * 1000;

    const timer = setTimeout(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % heroMedia.length);
    }, slideDuration);

    return () => clearTimeout(timer);
  }, [currentSlideIndex, heroMedia, homeContent.heroAutoSlide, homeContent.heroSlideDuration]);

  const activeMedia = heroMedia && heroMedia.length > 0 ? heroMedia[currentSlideIndex] : null;

  return (
    <div className="space-y-24 bg-studio-bg transition-colors duration-300">
      {/* 1. Hero Section with Bulletproof Background Video & AI Media */}
      <section className="relative flex items-center justify-start overflow-hidden bg-black" style={{ height: `${homeContent.heroHeight || 100}vh`, minHeight: '700px' }}>
        {/* Dynamic Background Media Layer (z-0) */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            {activeMedia && (
              <motion.div
                key={activeMedia.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: homeContent.heroTransitionSpeed || 1.2, ease: 'easeInOut' }}
                className="absolute inset-0 w-full h-full"
              >
                {activeMedia.type === 'video' && !videoError ? (
                  <div className="relative w-full h-full">
                    {/* Underneath Safety Net Poster Image (prevents black frames during video buffer/load) */}
                    <img
                      src={activeMedia.poster || activeMedia.url}
                      alt={activeMedia.title || 'Architectural Video'}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      poster={activeMedia.poster}
                      onError={() => setVideoError(true)}
                      onCanPlay={(e) => {
                        e.currentTarget.play().catch(() => {});
                      }}
                      className="absolute inset-0 w-full h-full object-cover scale-105"
                      src={activeMedia.url}
                    />
                  </div>
                ) : (
                  <motion.img
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.08 }}
                    transition={{ duration: activeMedia.duration || 7, ease: 'linear' }}
                    src={activeMedia.type === 'video' ? activeMedia.poster : activeMedia.url}
                    alt={activeMedia.title || 'Architectural Showcase'}
                    className="w-full h-full object-cover"
                  />
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Dark Gradient Overlay for Text Readability (z-10) */}
          <div
            className="absolute inset-0 z-10 bg-gradient-to-r from-black via-black/55 to-black/35 pointer-events-none"
            style={{ '--tw-gradient-from-position': '0%', opacity: (homeContent.heroOverlayOpacity || 55) / 100 }}
          />
        </div>

        {/* Hero Content Layer (z-20) */}
        <Container className="relative z-20 pt-20">
          <div className="max-w-3xl space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xs sm:text-sm font-sans font-medium tracking-[0.2em] text-[#FFFFFF]/90 uppercase"
            >
              {homeContent.heroSmallTagline || 'Architect | Urban Designer | Master Planner | BIM Specialist'}
            </motion.p>

            {/* Hero Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-heading text-4xl sm:text-6xl md:text-6xl font-normal text-[#FFFFFF] tracking-tight leading-[1.1]"
            >
              {homeContent.heroMainHeading || 'Prashant Roy'}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg font-sans font-light italic text-[#FFFFFF]/85 max-w-xl"
            >
              {homeContent.heroDescription || 'Designing places that connect people, nature, and the future.'}
            </motion.p>

            {/* Hero CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              {homeContent.heroButton1Text && (
                <Link to={homeContent.heroButton1Link || '/projects'}>
                  <Button variant="primary" size="lg" className="min-w-[170px] !bg-[#FFFFFF] !text-[#111111] border-[#FFFFFF] hover:!bg-[#C8A46B] hover:!text-[#FFFFFF] hover:border-[#C8A46B]">
                    {homeContent.heroButton1Text}
                  </Button>
                </Link>
              )}
              {homeContent.heroButton2Text && (
                <a href={homeContent.heroButton2Link || resumePdf.pdfUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" size="lg" className="min-w-[170px] !bg-black/50 !text-[#FFFFFF] border-[#FFFFFF]/70 hover:!bg-[#FFFFFF] hover:!text-[#111111] hover:border-[#FFFFFF]">
                    {homeContent.heroButton2Text}
                  </Button>
                </a>
              )}
              {homeContent.heroButton3Text && (
                <Link to={homeContent.heroButton3Link || '/contact'}>
                  <Button variant="accent" size="lg" className="min-w-[170px] !bg-[#C8A46B] !text-[#FFFFFF] border-[#C8A46B] hover:!bg-[#b08e57]">
                    {homeContent.heroButton3Text}
                  </Button>
                </Link>
              )}
            </motion.div>
          </div>
        </Container>

        {/* Active Slide Media Badge & Indicators Layer (z-30) */}
        {activeMedia && (
          <div className="absolute bottom-8 right-8 z-30 hidden sm:flex items-center gap-4 bg-black/50 backdrop-blur-md px-4 py-2 rounded-[12px] border border-[#FFFFFF]/20">
            <div className="text-right">
              <span className="text-[10px] font-sans font-medium text-[#FFFFFF] tracking-wider uppercase block">
                {activeMedia.title}
              </span>
              <span className="text-[9px] font-sans text-studio-accent tracking-widest uppercase block">
                {activeMedia.subtitle}
              </span>
            </div>
            <div className="flex items-center gap-1.5 ml-2 border-l border-[#FFFFFF]/20 pl-3">
              {heroMedia.map((media, idx) => (
                <button
                  key={media.id}
                  onClick={() => setCurrentSlideIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                    currentSlideIndex === idx ? 'w-6 bg-studio-accent' : 'w-1.5 bg-[#FFFFFF]/40 hover:bg-[#FFFFFF]'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Scroll Indicator (z-20) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 text-[#FFFFFF]/70">
          <span className="text-[10px] font-sans tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-[#FFFFFF] to-transparent animate-pulse" />
        </div>
      </section>

      {/* 2. About Preview Section */}
      <section className="py-16 sm:py-24 bg-studio-bg border-b border-studio-border">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Professional Profile Portrait Column */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[12px] overflow-hidden border border-studio-border bg-studio-secondaryBg group">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8888880.1_1px,transparent_1px),linear-gradient(to_bottom,#8888880.1_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
                
                <img
                  src={homeContent.aboutPreviewImage || "/hero/hero_arch_interior.png"}
                  alt={profile.name}
                  className="relative z-10 w-full aspect-[4/5] object-cover filter grayscale contrast-105 group-hover:grayscale-0 transition-all duration-700"
                />

                <div className="p-4 bg-studio-card border-t border-studio-border relative z-10 text-center">
                  <span className="font-heading text-lg text-studio-text font-normal block">{profile.name}</span>
                  <span className="text-[10px] font-sans text-studio-accent uppercase tracking-[0.2em]">{profile.title}</span>
                </div>
              </div>
            </div>

            {/* Short Narrative & CTA Column */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-sans tracking-[0.25em] text-studio-accent uppercase block">
                {homeContent.aboutPreviewTagline || '01 / STUDIO PROFILE'}
              </span>

              <h2 className="font-heading text-3xl sm:text-5xl font-normal text-studio-text leading-tight">
                {homeContent.aboutPreviewHeadline || 'Bridging technical rigor, environmental context, and spatial elegance.'}
              </h2>

              <div className="space-y-4 text-sm font-sans font-light text-studio-subtext leading-relaxed">
                <p>
                  {homeContent.aboutPreviewParagraph1 || 'Prashant Roy is a Principal Architect, Urban Designer, Master Planner, and BIM Specialist with over a decade of practice across Asia and Europe. His practice specializes in high-performance residential estates, commercial hubs, and ecological civic master plans.'}
                </p>
                <p>
                  {homeContent.aboutPreviewParagraph2 || 'Utilizing state-of-the-art computational modeling, daylight analysis, and climate-responsive detailing, every structure is designed to connect people, nature, and enduring architectural form.'}
                </p>
              </div>

              {/* Designation & Read More Action */}
              <div className="pt-6 border-t border-studio-border flex flex-wrap items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-sans font-medium text-studio-text block">{profile.name}</span>
                  <span className="text-[11px] font-sans text-studio-subtext uppercase tracking-wider">{profile.title}</span>
                </div>

                <Link to="/about">
                  <Button variant="primary" size="md">
                    Read More →
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Featured Projects Showcase Section */}
      <section className="py-12">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4 border-b border-studio-border pb-6">
            <div>
              <span className="text-xs font-sans tracking-[0.25em] text-studio-accent uppercase block mb-2">
                02 / SELECTED COMMISSIONS
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-normal text-studio-text">
                Featured Works
              </h2>
            </div>
            <Link
              to="/projects"
              className="text-xs font-sans font-semibold tracking-wider text-studio-text hover:text-studio-accent uppercase transition-colors"
            >
              View All Projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((proj) => (
              <Link
                key={proj.id}
                to={`/projects/${proj.id}`}
                className="group bg-studio-card border border-studio-border rounded-[12px] overflow-hidden hover:shadow-soft-hover transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-studio-secondaryBg">
                  <img
                    src={proj.mainImage}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4 bg-studio-bg/90 backdrop-blur px-3 py-1 rounded-[12px] text-[10px] font-sans font-medium tracking-wider uppercase text-studio-text">
                    {proj.category}
                  </div>
                </div>

                <div className="p-8 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-heading text-2xl font-normal text-studio-text group-hover:text-studio-accent transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs font-sans text-studio-subtext mt-1">
                      {proj.location} • {proj.year}
                    </p>
                    <p className="text-xs font-sans text-studio-subtext font-light line-clamp-2 mt-3 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  <span className="text-[11px] font-sans font-semibold tracking-wider text-studio-text group-hover:text-studio-accent uppercase pt-2 transition-colors">
                    Explore Project Specifications →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Key Statistics Counters Section */}
      <section className="py-16 sm:py-24 bg-studio-secondaryBg border-y border-studio-border">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {homeContent.stats && homeContent.stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="group bg-studio-card border border-studio-border rounded-[12px] p-8 sm:p-10 text-center hover:border-studio-accent/40 hover:shadow-soft-hover hover:-translate-y-1 transition-all duration-300"
              >
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.12, type: 'spring', stiffness: 200 }}
                  className="font-heading text-4xl sm:text-5xl font-normal text-studio-accent block mb-3 group-hover:scale-110 transition-transform duration-300"
                >
                  {stat.value}
                </motion.span>
                <span className="text-[11px] font-sans font-medium text-studio-subtext uppercase tracking-[0.2em] block">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Philosophy Statement Banner */}
      {homeContent.philosophyVisible !== false && (
        <section className="bg-studio-secondaryBg py-24 border-y border-studio-border">
          <Container className="text-center max-w-4xl">
            <span className="text-xs font-sans tracking-[0.3em] text-studio-accent uppercase block mb-4">
              {homeContent.philosophyLabel || '03 / DESIGN PHILOSOPHY'}
            </span>
            <h3 className="font-heading text-2xl sm:text-4xl font-normal text-studio-text leading-relaxed italic">
              {homeContent.philosophyQuote || '"Architecture must bridge the gap between technical rigor and environmental context. Every structure is a dialogue between human life and natural geometry."'}
            </h3>
            <p className="text-xs font-sans tracking-[0.2em] text-studio-subtext uppercase mt-6">
              — {homeContent.philosophyAuthor || 'Prashant Roy'}, {homeContent.philosophyDesignation || 'Principal Architect'}
            </p>
          </Container>
        </section>
      )}
    </div>
  );
};
