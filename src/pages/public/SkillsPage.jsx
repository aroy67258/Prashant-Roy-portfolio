import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Container } from '../../components/ui/Container';

export const SkillsPage = () => {
  const { skills } = usePortfolio();
  const visibleSkills = skills.filter((s) => s.isVisible);
  const categories = [...new Set(visibleSkills.map((s) => s.category))];

  return (
    <div className="pt-32 pb-24 space-y-16 bg-studio-bg transition-colors duration-300">
      <Container className="max-w-4xl">
        <div className="border-b border-studio-border pb-8 mb-12">
          <span className="text-xs font-sans font-medium tracking-[0.25em] text-studio-accent uppercase block mb-3">
            04 / COMPETENCIES
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-normal text-studio-text">
            Architectural Expertise
          </h1>
        </div>

        <div className="space-y-12">
          {categories.map((cat) => (
            <div key={cat} className="space-y-6">
              <h2 className="text-xs font-sans font-semibold tracking-[0.2em] text-studio-accent uppercase border-b border-studio-border pb-3">
                {cat}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {visibleSkills
                  .filter((s) => s.category === cat)
                  .map((skill) => (
                    <div
                      key={skill.id}
                      className="bg-studio-card border border-studio-border p-6 rounded-[12px] flex items-center justify-between hover:border-studio-text transition-colors"
                    >
                      <span className="text-sm font-sans font-medium text-studio-text">{skill.name}</span>
                      <span className="text-[10px] font-sans font-semibold tracking-wider text-studio-subtext uppercase px-3 py-1 rounded-[12px] bg-studio-secondaryBg border border-studio-border">
                        {skill.level}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};
