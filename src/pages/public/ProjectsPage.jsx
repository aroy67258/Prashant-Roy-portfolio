import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import { Container } from '../../components/ui/Container';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';

export const ProjectsPage = () => {
  const { projects } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const visibleProjects = projects.filter((p) => p.isVisible);
  const categories = ['All', ...new Set(visibleProjects.map((p) => p.category))];

  const filteredProjects = visibleProjects.filter((p) =>
    selectedCategory === 'All' || p.category === selectedCategory
  );

  return (
    <div className="pt-32 pb-24 space-y-16 bg-studio-bg transition-colors duration-300">
      <Container>
        {/* Header */}
        <div className="border-b border-studio-border pb-8 mb-12">
          <span className="text-xs font-sans font-medium tracking-[0.25em] text-studio-accent uppercase block mb-3">
            02 / COMMISSIONS
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-normal text-studio-text">
            Architectural Projects
          </h1>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 pb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-[12px] text-xs font-sans tracking-wider uppercase transition-all cursor-pointer border ${
                selectedCategory === cat
                  ? 'bg-studio-text text-studio-bg border-studio-text font-semibold'
                  : 'bg-studio-card text-studio-subtext border-studio-border hover:border-studio-text hover:text-studio-text'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="group bg-studio-card border border-studio-border rounded-[12px] overflow-hidden hover:shadow-soft-hover transition-all duration-300 flex flex-col justify-between"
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
                  <p className="text-xs font-sans text-studio-subtext font-light line-clamp-3 mt-3 leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-studio-border">
                  <button
                    onClick={() => setActiveModalProject(proj)}
                    className="text-xs font-sans font-semibold tracking-wider text-studio-accent hover:text-studio-text uppercase cursor-pointer"
                  >
                    Quick Spec
                  </button>
                  <Link
                    to={`/projects/${proj.id}`}
                    className="text-xs font-sans font-semibold tracking-wider text-studio-text hover:text-studio-accent uppercase"
                  >
                    Full Page →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* Quick Spec Modal */}
      <Modal
        isOpen={Boolean(activeModalProject)}
        onClose={() => setActiveModalProject(null)}
        title={activeModalProject?.title || 'Project Preview'}
      >
        {activeModalProject && (
          <div className="space-y-6">
            <img
              src={activeModalProject.mainImage}
              alt={activeModalProject.title}
              className="w-full aspect-video object-cover rounded-[12px] border border-studio-border"
            />
            <div className="grid grid-cols-2 gap-4 bg-studio-secondaryBg p-4 rounded-[12px] text-xs font-sans border border-studio-border">
              <div>
                <span className="text-studio-subtext uppercase block text-[10px]">CATEGORY</span>
                <span className="text-studio-text font-semibold">{activeModalProject.category}</span>
              </div>
              <div>
                <span className="text-studio-subtext uppercase block text-[10px]">LOCATION</span>
                <span className="text-studio-text font-semibold">{activeModalProject.location}</span>
              </div>
              <div>
                <span className="text-studio-subtext uppercase block text-[10px]">COMPLETION</span>
                <span className="text-studio-text font-semibold">{activeModalProject.year}</span>
              </div>
              <div>
                <span className="text-studio-subtext uppercase block text-[10px]">CLIENT</span>
                <span className="text-studio-text font-semibold">{activeModalProject.client}</span>
              </div>
            </div>
            <div>
              <h4 className="font-heading text-lg font-normal text-studio-text mb-2">Architectural Brief</h4>
              <p className="text-xs font-sans font-light text-studio-subtext leading-relaxed">{activeModalProject.description}</p>
            </div>
            <div className="pt-4 flex justify-end gap-3">
              <Button variant="secondary" size="sm" onClick={() => setActiveModalProject(null)}>
                Close Preview
              </Button>
              <Link to={`/projects/${activeModalProject.id}`}>
                <Button variant="primary" size="sm">
                  View Full Showcase
                </Button>
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
