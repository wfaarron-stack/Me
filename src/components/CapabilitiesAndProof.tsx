import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { CAPABILITIES, TESTIMONIALS } from '../data/studioData';

export function CapabilitiesAndProof() {
  const [expandedId, setExpandedId] = useState<string>(CAPABILITIES[0].id);

  const toggleCapability = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <>
      {/* Capabilities Section */}
      <section
        id="capabilities"
        className="border-t border-[#e5e7eb] bg-[#f6f7f9] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
                  Capabilities
                </h2>
                <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-[#4b5563]">
                  We take on a small number of partner-led commissions each year
                  so direction, craft, and engineering stay closely connected.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#d1d5db] border-y border-[#d1d5db]">
                {CAPABILITIES.map((cap) => {
                  const isOpen = expandedId === cap.id;
                  return (
                    <div key={cap.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleCapability(cap.id)}
                        className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-150 hover:text-[#2563eb] cursor-pointer"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span className="font-display text-sm font-medium text-[#525866] tabular-nums shrink-0">
                            {cap.index}
                          </span>
                          <div>
                            <h3 className="font-display text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl">
                              {cap.title}
                            </h3>
                            <p className="mt-1.5 text-xs text-[#525866] tabular-nums">
                              Typical engagement: {cap.timeline}
                            </p>
                          </div>
                        </div>

                        <span
                          className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#d1d5db] bg-white text-[#111827]"
                          aria-hidden="true"
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="animate-fade-in-up pb-7 pl-8 sm:pl-[52px]">
                          <p className="max-w-[60ch] text-[15px] leading-relaxed text-[#4b5563]">
                            {cap.summary}
                          </p>
                          <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {cap.deliverables.map((item) => (
                              <p
                                key={item}
                                className="text-sm font-medium text-[#111827]"
                              >
                                <span
                                  className="mr-2 text-[#2563eb]"
                                  aria-hidden="true"
                                >
                                  ·
                                </span>
                                {item}
                              </p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Attributable Client Proof / Testimonials */}
      <section
        id="testimonials"
        className="border-t border-[#e5e7eb] bg-white py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e5e7eb] pb-8 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              Client Notes
            </h2>
            <p className="text-sm text-[#525866]">
              Reflections from recent identity and spatial commissions
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-14">
            {TESTIMONIALS.map((item, idx) => (
              <figure
                key={item.id}
                className={`flex flex-col justify-between ${
                  idx > 0
                    ? 'border-t border-[#e5e7eb] pt-10 md:border-t-0 md:border-l md:pt-0 md:pl-14'
                    : ''
                }`}
              >
                <blockquote className="font-serif-editorial text-xl leading-[1.55] text-[#111827] sm:text-[22px]">
                  “{item.quote}”
                </blockquote>

                <figcaption className="mt-8 flex flex-col gap-1 border-t border-[#e5e7eb] pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-[#111827]">
                      {item.author}
                    </span>
                    <span className="text-xs font-medium text-[#2563eb] tabular-nums">
                      {item.outcome}
                    </span>
                  </div>
                  <p className="text-xs text-[#525866]">
                    {item.role}
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    {item.organization}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
