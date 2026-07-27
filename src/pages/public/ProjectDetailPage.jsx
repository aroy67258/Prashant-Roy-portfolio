import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';

export const ProjectDetailPage = () => {
  const { id } = useParams();
  const { projects } = usePortfolio();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="pt-32 pb-24 text-center bg-studio-bg">
        <Container>
          <h2 className="font-heading text-3xl font-normal text-studio-text">Project Not Found</h2>
          <p className="text-studio-subtext text-xs font-sans mt-2 mb-6">The requested architectural project could not be located.</p>
          <Link to="/projects">
            <Button variant="primary">Back to Projects</Button>
          </Link>
        </Container>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 space-y-16 bg-studio-bg transition-colors duration-300">
      <Container className="max-w-5xl space-y-12">
        <Link to="/projects" className="text-xs font-sans font-semibold tracking-wider text-studio-subtext hover:text-studio-text uppercase">
          ← Back to Portfolio
        </Link>

        {/* Title */}
        <div className="space-y-3 border-b border-studio-border pb-8">
          <span className="text-xs font-sans font-medium tracking-[0.25em] text-studio-accent uppercase block">
            {project.category}
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-normal text-studio-text">
            {project.title}
          </h1>
        </div>

        {/* Key Specs Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-8 bg-studio-secondaryBg border border-studio-border rounded-[12px] font-sans text-xs">
          <div>
            <span className="text-studio-subtext uppercase tracking-wider block mb-1">LOCATION</span>
            <span className="font-medium text-studio-text">{project.location}</span>
          </div>
          <div>
            <span className="text-studio-subtext uppercase tracking-wider block mb-1">COMPLETION</span>
            <span className="font-medium text-studio-text">{project.year}</span>
          </div>
          <div>
            <span className="text-studio-subtext uppercase tracking-wider block mb-1">CLIENT</span>
            <span className="font-medium text-studio-text">{project.client}</span>
          </div>
          <div>
            <span className="text-studio-subtext uppercase tracking-wider block mb-1">CATEGORY</span>
            <span className="font-medium text-studio-accent">{project.category}</span>
          </div>
        </div>

        {/* Hero Image */}
        <div className="rounded-[12px] overflow-hidden border border-studio-border aspect-[16/9] bg-studio-secondaryBg">
          <img src={project.mainImage} alt={project.title} className="w-full h-full object-cover" />
        </div>

        {/* Narrative */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-6">
          <div className="md:col-span-8 space-y-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-normal text-studio-text">
              Architectural Concept & Technical Execution
            </h2>
            <p className="text-sm font-sans font-light text-studio-subtext leading-relaxed whitespace-pre-line">
              {project.description}
            </p>
          </div>

          <div className="md:col-span-4 bg-studio-secondaryBg p-8 rounded-[12px] border border-studio-border space-y-6 h-fit">
            <h3 className="font-heading text-xl font-normal text-studio-text">Inquire About Similar Commissions</h3>
            <p className="text-xs font-sans font-light text-studio-subtext leading-relaxed">
              Consult Prashant Roy for bespoke estate designs, commercial masterplanning, or architectural advisory.
            </p>
            <Link to="/contact" className="block">
              <Button variant="primary" size="sm" className="w-full">
                Consult Prashant Roy
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
};
