import React from 'react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import { Container } from '../ui/Container';

export const Footer = () => {
  const { resumePdf } = usePortfolio();

  return (
    <footer className="bg-studio-bg text-studio-text py-16 border-t border-studio-border transition-colors duration-300">
      <Container className="space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-studio-border pb-12">
          <div>
            <h3 className="font-heading text-2xl font-medium tracking-tight text-studio-text">
              PRASHANT ROY
            </h3>
            <p className="text-xs font-sans text-studio-accent tracking-[0.2em] uppercase mt-1">
              Architectural Studio & Master Planning
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-xs font-sans tracking-wider uppercase text-studio-subtext">
            <Link to="/projects" className="hover:text-studio-accent transition-colors">Projects</Link>
            <Link to="/about" className="hover:text-studio-accent transition-colors">About</Link>
            <Link to="/experience" className="hover:text-studio-accent transition-colors">Experience</Link>
            <Link to="/skills" className="hover:text-studio-accent transition-colors">Skills</Link>
            <Link to="/portfolio-pdf" className="hover:text-studio-accent transition-colors">Portfolio PDF</Link>
            <a href={resumePdf.pdfUrl} target="_blank" rel="noopener noreferrer" className="hover:text-studio-accent transition-colors">
              Download Resume
            </a>
            <Link to="/contact" className="hover:text-studio-accent transition-colors">Contact</Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center text-xs font-sans text-studio-subtext gap-4">
          <p>© {new Date().getFullYear()} Prashant Roy. All rights reserved.</p>
          <p className="text-studio-accent">Spatial Design & Environmental Architecture</p>
        </div>
      </Container>
    </footer>
  );
};
