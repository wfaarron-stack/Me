import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HERO_IMAGE, MARQUEE_ITEMS, STUDIO_METRICS } from '../data/studioData';
import { PortfolioImage } from './PortfolioImage';

interface HeroProps {
  onStartProject: () => void;
}

export function Hero({ onStartProject }: HeroProps) {
  return (
    <section id="top" className="bg-white">
      <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-14 sm:px-8 lg:pt-16 lg:pb-16">
        {/* Balanced Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
            <div>
              <p className="text-sm font-medium text-[#525866]">
                Independent Design &amp; Creative Direction
                <span className="mx-2 text-[#cbd5e1]" aria-hidden="true">
                  ·
                </span>
                Zurich
              </p>

              <h1
                className="mt-5 font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[#111827]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.1vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                Quiet systems built to last across print, screen, and space.
              </h1>

              <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-[#4b5563] sm:text-[17px]">
                Funicula partners with cultural institutions, publishers, and
                design-led technology teams to craft disciplined visual identities,
                digital products, and architectural monographs.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#work"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#111827] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f2937] whitespace-nowrap shrink-0"
              >
                View Selected Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onStartProject}
                className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#111827] transition-colors duration-150 hover:text-[#2563eb] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="border-b border-[#cbd5e1] pb-0.5 transition-colors group-hover:border-[#2563eb]">
                  Book an Intro Call
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#525866] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563eb]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#e5e7eb] lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <PortfolioImage
                src={HERO_IMAGE.url}
                alt={HERO_IMAGE.alt}
                title="Funicula Studio, Zurich"
                priority
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Strip */}
        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-[#e5e7eb] pt-8 lg:grid-cols-4 lg:gap-y-0">
          {STUDIO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={idx > 0 ? 'lg:border-l lg:border-[#e5e7eb] lg:pl-8' : ''}
            >
              <p className="font-display text-3xl font-semibold tracking-tight text-[#111827] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#111827]">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#525866]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        className="marquee-wrapper overflow-hidden border-y border-[#e5e7eb] bg-[#f6f7f9] py-3.5"
        aria-label="Practice disciplines"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center"
            >
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="flex items-center text-sm font-medium tracking-[-0.01em] text-[#4b5563] whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span
                    className="mx-6 text-[#9ca3af]"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
