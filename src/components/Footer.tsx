import { ArrowUp } from 'lucide-react';
import { STUDIO_EMAIL } from '../data/studioData';

export function Footer() {
  return (
    <footer className="border-t border-[#e5e7eb] bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-[#111827]"
            >
              Funicula
            </a>
            <p className="mt-1.5 text-sm text-[#525866]">
              Zurich, Switzerland
              <span className="mx-2 text-[#cbd5e1]" aria-hidden="true">
                ·
              </span>
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="transition-colors hover:text-[#111827]"
              >
                {STUDIO_EMAIL}
              </a>
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#525866]"
          >
            <a href="#work" className="transition-colors hover:text-[#111827]">
              Work
            </a>
            <a
              href="#capabilities"
              className="transition-colors hover:text-[#111827]"
            >
              Capabilities
            </a>
            <a
              href="#testimonials"
              className="transition-colors hover:text-[#111827]"
            >
              Testimonials
            </a>
            <a href="#contact" className="transition-colors hover:text-[#111827]">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#e5e7eb] pt-6 text-xs text-[#525866] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>© 2026 Funicula Studio</span>
            <span aria-hidden="true">·</span>
            <span>Edition shiny-octo-funicula</span>
            <span aria-hidden="true">·</span>
            <span>All rights reserved</span>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-[#111827] transition-colors hover:text-[#2563eb] whitespace-nowrap shrink-0"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
