import { ArrowUpRight, Bookmark } from 'lucide-react';
import { DISCIPLINE_FILTERS } from '../data/studioData';
import type { FilterOption, Project } from '../types/portfolio';
import { PortfolioImage } from './PortfolioImage';

interface SelectedWorksProps {
  projects: Project[];
  activeFilter: FilterOption;
  savedIds: string[];
  onFilterChange: (filter: FilterOption) => void;
  onSelectProject: (project: Project) => void;
  onToggleSave: (projectId: string) => void;
}

export function SelectedWorks({
  projects,
  activeFilter,
  savedIds,
  onFilterChange,
  onSelectProject,
  onToggleSave,
}: SelectedWorksProps) {
  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Saved') return savedIds.includes(project.id);
    return project.discipline === activeFilter;
  });

  const filterTabs: { value: FilterOption; label: string }[] = [
    ...(DISCIPLINE_FILTERS as { value: FilterOption; label: string }[]),
    ...(savedIds.length > 0 || activeFilter === 'Saved'
      ? [{ value: 'Saved' as FilterOption, label: `Saved (${savedIds.length})` }]
      : []),
  ];

  return (
    <section id="work" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section header + segmented filter bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#e5e7eb] pb-8 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              Selected Works
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-[15px] leading-relaxed text-[#525866]">
              Commissioned identity systems, spatial wayfinding, monographs, and
              digital interfaces completed between 2024 and 2026.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-[#f6f7f9] p-1 lg:self-auto"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(tab.value)}
                  className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    isActive
                      ? 'bg-white text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.06)]'
                      : 'text-[#525866] hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty state when Saved view has no items */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#e5e7eb] bg-[#f6f7f9] px-6 py-16 text-center">
            <p className="font-display text-lg font-semibold text-[#111827]">
              No saved projects yet
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#525866]">
              Bookmark any case study to keep a personal shortlist while browsing
              the portfolio.
            </p>
            <button
              type="button"
              onClick={() => onFilterChange('All')}
              className="mt-6 inline-flex min-h-10 items-center justify-center rounded-lg bg-[#111827] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1f2937] cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          /* Dynamic Asymmetric Bento Grid */
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const isLeadWide =
                activeFilter === 'All' && project.featuredSpan === 'wide';
              const isSaved = savedIds.includes(project.id);

              return (
                <article
                  key={project.id}
                  className={`group flex flex-col ${
                    isLeadWide ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className={`relative block w-full overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#f6f7f9] text-left transition-colors duration-200 hover:border-[#cbd5e1] cursor-pointer ${
                      isLeadWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                    aria-label={`Open case study: ${project.title}`}
                  >
                    <PortfolioImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      title={project.title}
                      graphicPoster={project.graphicPoster}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  {/* Card Header & Unboxed Metadata */}
                  <div className="mt-4 flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-x-2 text-xs text-[#525866] tabular-nums">
                          <span>{project.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.discipline}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.year}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{project.client}</span>
                        </p>

                        <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[#111827]">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex items-center gap-1.5 text-left transition-colors duration-150 hover:text-[#2563eb] cursor-pointer"
                          >
                            <span>{project.title}</span>
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 text-[#9ca3af] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563eb]"
                              aria-hidden="true"
                            />
                          </button>
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleSave(project.id)}
                        aria-label={
                          isSaved
                            ? `Remove ${project.title} from saved projects`
                            : `Save ${project.title}`
                        }
                        aria-pressed={isSaved}
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 cursor-pointer ${
                          isSaved
                            ? 'border-[#2563eb] bg-[#eff6ff] text-[#2563eb]'
                            : 'border-transparent text-[#6b7280] hover:border-[#e5e7eb] hover:bg-[#f6f7f9] hover:text-[#111827]'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#4b5563]">
                      {project.summary}
                    </p>

                    <div className="mt-auto pt-3 text-xs font-medium text-[#111827] tabular-nums">
                      <span>{project.metricValue}</span>
                      <span className="ml-1.5 font-normal text-[#525866]">
                        {project.metricLabel}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
