import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Container } from '../../components/ui/Container';

export const ExperiencePage = () => {
  const { experience } = usePortfolio();
  const visibleExp = experience.filter((e) => e.isVisible);

  return (
    <div className="pt-32 pb-24 space-y-16 bg-studio-bg transition-colors duration-300">
      <Container className="max-w-4xl">
        <div className="border-b border-studio-border pb-8 mb-12">
          <span className="text-xs font-sans font-medium tracking-[0.25em] text-studio-accent uppercase block mb-3">
            03 / CAREER HISTORY
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-normal text-studio-text">
            Professional Experience
          </h1>
        </div>

        {/* Minimal Timeline */}
        <div className="relative border-l border-studio-border ml-4 pl-8 space-y-12">
          {visibleExp.map((exp) => (
            <div key={exp.id} className="relative group">
              {/* Node dot */}
              <div className="absolute -left-[37px] top-1.5 w-3 h-3 rounded-full bg-studio-bg border-2 border-studio-accent group-hover:scale-125 transition-transform" />

              <div className="bg-studio-card border border-studio-border p-8 rounded-[12px] space-y-4 hover:border-studio-text transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-2xl font-normal text-studio-text">{exp.role}</h3>
                  <span className="text-xs font-sans font-semibold tracking-wider text-studio-accent uppercase border border-studio-accent/30 px-3 py-1 rounded-[12px] bg-studio-accent/5">
                    {exp.duration}
                  </span>
                </div>

                <p className="text-xs font-sans font-medium text-studio-text uppercase tracking-wider">
                  {exp.firm} <span className="text-studio-subtext font-light">• {exp.location}</span>
                </p>

                <p className="text-xs font-sans font-light text-studio-subtext leading-relaxed pt-2 border-t border-studio-border">
                  {exp.highlights}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};
