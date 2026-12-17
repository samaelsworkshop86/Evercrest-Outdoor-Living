import { ArrowUpRight } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolio';
import { AssetImage } from './AssetImage';

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
  variant?: 'featured' | 'masonry';
}

export function ProjectCard({
  project,
  onSelect,
  variant = 'featured',
}: ProjectCardProps) {
  const aspectClass =
    variant === 'masonry'
      ? project.aspectHint === 'tall'
        ? 'aspect-[4/5]'
        : project.aspectHint === 'wide'
          ? 'aspect-[16/10]'
          : 'aspect-[4/3]'
      : 'aspect-[16/11]';

  return (
    <article className="group bg-white border border-[#242824]/10 rounded-[4px] overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-[0_16px_38px_rgba(20,43,35,0.1)]">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="text-left w-full flex flex-col flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B99A63]"
        aria-label={`Inspect project details: ${project.title}`}
      >
        <div className={`relative w-full overflow-hidden ${aspectClass}`}>
          <AssetImage
            assetKey={project.assetKey}
            className="w-full h-full"
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#142B23]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#142B23]/90 text-[#F6F4ED] text-xs font-medium tracking-wide rounded-[3px] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
          >
            <span>View Project</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#B99A63]" />
          </span>
        </div>

        <div className="p-6 flex flex-col flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs tracking-[0.08em] uppercase text-[#203D31] font-semibold mb-2">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#849780]">Demonstration Content</span>
          </div>

          <h3 className="font-serif text-[1.5rem] leading-snug text-[#142B23] group-hover:text-[#203D31] transition-colors mb-2.5">
            {project.title}
          </h3>

          <p className="text-[0.96875rem] leading-[1.65] text-[#242824]/85">
            {project.shortDescription}
          </p>
        </div>
      </button>
    </article>
  );
}
