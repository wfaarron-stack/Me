import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  X,
} from 'lucide-react';
import type { Discipline, Project } from '../types/portfolio';
import { PortfolioImage } from './PortfolioImage';

interface ProjectLightboxProps {
  project: Project | null;
  allProjects: Project[];
  isSaved: boolean;
  onClose: () => void;
  onNavigate: (project: Project) => void;
  onToggleSave: (projectId: string) => void;
  onInquireSimilar: (discipline: Discipline) => void;
}

export function ProjectLightbox({
  project,
  allProjects,
  isSaved,
  onClose,
  onNavigate,
  onToggleSave,
  onInquireSimilar,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;

    const currentIndex = allProjects.findIndex((p) => p.id === project.id);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const nextProject = allProjects[(currentIndex + 1) % allProjects.length];
        onNavigate(nextProject);
      } else if (event.key === 'ArrowLeft') {
        const prevProject =
          allProjects[
            (currentIndex - 1 + allProjects.length) % allProjects.length
          ];
        onNavigate(prevProject);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, allProjects, onClose, onNavigate]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/60 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      onClick={onClose}
    >
      <div
        className="animate-fade-in-up relative flex max-h-[92vh] w-full max-w-[1080px] flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Control Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#e5e7eb] px-5 py-3.5 sm:px-8">
          <p className="flex items-center gap-2 text-xs font-medium text-[#525866] tabular-nums truncate">
            <span>Case Study {project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.discipline}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(project.id)}
              aria-pressed={isSaved}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? 'border-[#2563eb] bg-[#eff6ff] text-[#2563eb]'
                  : 'border-[#e5e7eb] bg-white text-[#111827] hover:bg-[#f6f7f9]'
              }`}
            >
              <Bookmark
                className="h-3.5 w-3.5"
                fill={isSaved ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              {isSaved ? 'Saved' : 'Save'}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white text-[#111827] transition-colors hover:bg-[#f6f7f9] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#f6f7f9]">
            <PortfolioImage
              src={project.imageUrl}
              alt={project.imageAlt}
              title={project.title}
              graphicPoster={project.graphicPoster}
              className="h-full w-full"
              imgClassName="h-full w-full object-cover"
              priority
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Main Editorial Narrative */}
            <div className="lg:col-span-7">
              <h2
                id="lightbox-project-title"
                className="font-display text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-3 font-serif-editorial text-lg leading-relaxed text-[#374151]">
                {project.summary}
              </p>

              <div className="mt-8 space-y-6 border-t border-[#e5e7eb] pt-6 text-[15px] leading-relaxed text-[#4b5563]">
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#111827]">
                    Challenge
                  </h3>
                  <p className="mt-1.5">{project.challenge}</p>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold text-[#111827]">
                    Approach
                  </h3>
                  <p className="mt-1.5">{project.approach}</p>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold text-[#111827]">
                    Outcome
                  </h3>
                  <p className="mt-1.5">{project.outcome}</p>
                </div>
              </div>
            </div>

            {/* Metadata & Measured Result Rail */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-xl bg-[#f6f7f9] p-6">
                <p className="text-xs font-medium text-[#525866]">
                  Measured Result
                </p>
                <p className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#111827] tabular-nums">
                  {project.metricValue}
                </p>
                <p className="mt-1.5 text-sm leading-snug text-[#4b5563]">
                  {project.metricLabel}
                </p>
              </div>

              <dl className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb] text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#525866]">Client</dt>
                  <dd className="text-right font-medium text-[#111827]">
                    {project.client}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#525866]">Location</dt>
                  <dd className="text-right font-medium text-[#111827]">
                    {project.location}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#525866]">Role</dt>
                  <dd className="text-right font-medium text-[#111827]">
                    {project.role}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-[#525866]">Deliverables</dt>
                  <dd className="mt-1.5 text-[#111827]">
                    {project.deliverables.join(' · ')}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onInquireSimilar(project.discipline)}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1d4ed8] cursor-pointer"
              >
                Inquire About Similar Work
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Prev / Next Bar */}
        <div className="flex items-center justify-between gap-4 border-t border-[#e5e7eb] bg-[#f6f7f9] px-5 py-3 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate(prevProject)}
            className="inline-flex min-h-9 items-center gap-2 text-sm font-medium text-[#111827] transition-colors hover:text-[#2563eb] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline truncate max-w-[200px]">
              {prevProject.title}
            </span>
            <span className="sm:hidden">Previous</span>
          </button>

          <span className="text-xs text-[#525866] tabular-nums">
            {currentIndex + 1} / {allProjects.length}
          </span>

          <button
            type="button"
            onClick={() => onNavigate(nextProject)}
            className="inline-flex min-h-9 items-center gap-2 text-sm font-medium text-[#111827] transition-colors hover:text-[#2563eb] cursor-pointer"
          >
            <span className="hidden sm:inline truncate max-w-[200px]">
              {nextProject.title}
            </span>
            <span className="sm:hidden">Next</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
