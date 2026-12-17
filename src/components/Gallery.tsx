import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { Lightbox } from './Lightbox';
import { useRouter } from '../utils/router';

export function Gallery() {
  const { navigate } = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All Projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Projects') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter(
      (project) =>
        project.category === activeCategory ||
        project.secondaryCategories?.includes(activeCategory)
    );
  }, [activeCategory]);

  const selectedIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return filteredProjects.findIndex((p) => p.id === selectedProjectId);
  }, [filteredProjects, selectedProjectId]);

  const selectedProject = selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

  const handlePrev = () => {
    if (filteredProjects.length === 0 || selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[prevIdx].id);
  };

  const handleNext = () => {
    if (filteredProjects.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[nextIdx].id);
  };

  const handlePlanSimilar = (project: PortfolioProject) => {
    setSelectedProjectId(null);
    navigate('/about-contact', {
      service: project.category,
      sectionId: 'estimate-form',
    });
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#242824]/12">
        <div
          role="tablist"
          aria-label="Filter projects by landscaping discipline"
          className="flex flex-wrap items-center gap-2"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[42px] px-4 py-2 text-sm font-medium rounded-[3px] transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#142B23] text-[#F6F4ED] shadow-sm'
                    : 'bg-white text-[#242824]/85 border border-[#242824]/15 hover:border-[#203D31] hover:text-[#142B23]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="text-sm text-[#242824]/75 tabular-nums whitespace-nowrap shrink-0">
          Showing {filteredProjects.length} of {PORTFOLIO_PROJECTS.length} demonstration concepts
        </p>
      </div>

      <motion.div
        layout={!prefersReducedMotion}
        className="columns-1 md:columns-2 lg:columns-3 gap-7 space-y-7"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="break-inside-avoid"
            >
              <ProjectCard
                project={project}
                variant="masonry"
                onSelect={(p) => setSelectedProjectId(p.id)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Lightbox
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onPrevProject={handlePrev}
        onNextProject={handleNext}
        onRequestEstimate={handlePlanSimilar}
        currentIndex={selectedIndex}
        totalCount={filteredProjects.length}
      />
    </div>
  );
}
