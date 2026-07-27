import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { Container } from '../ui/Container';
import { Sun, Moon, Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'PROJECTS', path: '/projects' },
    { name: 'EXPERIENCE', path: '/experience' },
    { name: 'SKILLS', path: '/skills' },
    { name: 'PORTFOLIO PDF', path: '/portfolio-pdf' },
    { name: 'RESUME', path: '/resume' },
    { name: 'CONTACT ME', path: '/contact' }
  ];

  const isSolid = scrolled || !isHomePage;

  // Breadcrumb Label Detection
  const getBreadcrumbLabel = () => {
    const p = location.pathname;
    if (p === '/about') return 'About';
    if (p === '/projects') return 'Projects';
    if (p.startsWith('/projects/')) return 'Projects / Project Details';
    if (p === '/experience') return 'Experience';
    if (p === '/skills') return 'Skills';
    if (p === '/portfolio-pdf') return 'Portfolio PDF';
    if (p === '/resume') return 'Resume';
    if (p === '/contact') return 'Contact Me';
    return 'Details';
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isSolid
            ? 'bg-studio-bg/95 backdrop-blur-md border-b border-studio-border py-4 shadow-soft'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
        }`}
      >
        <Container className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="group flex flex-col">
            <span
              className={`font-heading text-lg sm:text-xl font-medium tracking-tight transition-colors ${
                isSolid
                  ? 'text-studio-text group-hover:text-studio-accent'
                  : 'text-[#FFFFFF] group-hover:text-studio-accent'
              }`}
            >
              PRASHANT ROY
            </span>
            <span
              className={`text-[9px] tracking-[0.25em] font-sans font-light uppercase transition-colors ${
                isSolid ? 'text-studio-subtext' : 'text-[#FFFFFF]/80'
              }`}
            >
              ARCHITECT
            </span>
          </Link>

          {/* Desktop Navigation & Theme Controls */}
          <div className="flex items-center gap-6 md:gap-8">
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => {
                const isActive =
                  item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`text-[11px] font-sans tracking-[0.15em] transition-all relative py-1 ${
                      isActive
                        ? 'text-studio-accent font-semibold'
                        : isSolid
                        ? 'text-studio-subtext hover:text-studio-text'
                        : 'text-[#FFFFFF]/80 hover:text-[#FFFFFF]'
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="navbar-active-indicator"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-studio-accent rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme mode"
              className={`p-2 rounded-full border transition-all duration-300 cursor-pointer ${
                isSolid
                  ? 'border-studio-border bg-studio-secondaryBg text-studio-text hover:border-studio-accent'
                  : 'border-[#FFFFFF]/30 bg-black/40 text-[#FFFFFF] hover:border-studio-accent'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-studio-text" />
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg border transition-colors ${
                isSolid
                  ? 'border-studio-border text-studio-text'
                  : 'border-[#FFFFFF]/30 text-[#FFFFFF]'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </Container>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-studio-bg border-b border-studio-border overflow-hidden px-6 py-4 space-y-2 mt-3"
            >
              {navItems.map((item) => {
                const isActive =
                  item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block text-xs font-sans tracking-[0.15em] py-2.5 px-3 rounded-lg transition-colors ${
                      isActive
                        ? 'text-studio-accent font-semibold bg-studio-accent/10 border-l-2 border-studio-accent'
                        : 'text-studio-subtext hover:text-studio-text hover:bg-studio-secondaryBg'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Inner Pages Breadcrumb Bar */}
      {!isHomePage && (
        <div className="fixed top-[65px] sm:top-[73px] left-0 right-0 z-40 bg-studio-bg/90 backdrop-blur-md border-b border-studio-border py-2.5 transition-colors duration-300">
          <Container>
            <nav className="flex items-center gap-2 text-[11px] font-sans text-studio-subtext">
              <Link to="/" className="hover:text-studio-accent transition-colors font-medium">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-studio-subtext/60" />
              <span className="text-studio-text font-medium">{getBreadcrumbLabel()}</span>
            </nav>
          </Container>
        </div>
      )}
    </>
  );
};
