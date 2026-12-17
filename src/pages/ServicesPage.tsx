import { ArrowRight, Check } from 'lucide-react';
import { Hero } from '../components/Hero';
import { AssetImage } from '../components/AssetImage';
import { ParallaxSection, Reveal } from '../components/ParallaxSection';
import { CTASection } from '../components/CTASection';
import { FULL_SERVICES_PAGE } from '../data/services';
import { useRouter } from '../utils/router';

const SERVICE_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    description:
      'On-site walkthrough to understand your architectural style, terrain grades, sun patterns, and outdoor priorities.',
  },
  {
    step: '02',
    title: 'Design & Planning',
    description:
      'Scaled layout drawings, natural stone and botanical selections, lighting zones, and transparent scope planning.',
  },
  {
    step: '03',
    title: 'Project Preparation',
    description:
      'Precision grading, drainage routing, utility protection, and deep aggregate base compaction before finishing.',
  },
  {
    step: '04',
    title: 'Installation',
    description:
      'Dedicated masons and horticultural crews construct patios, walls, pergolas, lighting, turf, and lush garden beds.',
  },
  {
    step: '05',
    title: 'Final Walkthrough',
    description:
      'Comprehensive quality inspection together—including evening lighting review—with seasonal care guidance.',
  },
];

export function ServicesPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <Hero
        assetKey="poolPatio"
        eyebrow="Comprehensive Capabilities"
        headline="Landscaping Services Designed Around Your Vision."
        supportingText="From master spatial planning and lush botanical beds to structural stonework, outdoor rooms, and twilight illumination—every discipline works in concert."
        primaryCta={{
          label: 'Request a Free Estimate',
          onClick: () => navigate('/about-contact', { sectionId: 'estimate-form' }),
        }}
        secondaryCta={{
          label: 'Browse Our Work',
          onClick: () => navigate('/our-work'),
        }}
      />

      <section className="py-20 lg:py-28 bg-[#F6F4ED]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-24 lg:space-y-32">
          {FULL_SERVICES_PAGE.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <Reveal>
                    <ParallaxSection offset={16}>
                      <div className="aspect-[16/11] rounded-[4px] overflow-hidden border border-[#242824]/12 shadow-md">
                        <AssetImage
                          assetKey={service.assetKey}
                          className="w-full h-full"
                        />
                      </div>
                    </ParallaxSection>
                  </Reveal>
                </div>

                <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <Reveal delay={0.08} className="space-y-5">
                    <div className="flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#203D31] font-semibold">
                      <span className="text-[#B99A63] tabular-nums">{service.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>Service Discipline</span>
                    </div>

                    <h2 className="font-serif text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.1] text-[#142B23]">
                      {service.title}
                    </h2>

                    <p className="text-[1.0625rem] leading-[1.7] text-[#242824]/90">
                      {service.fullDescription}
                    </p>

                    <div className="pt-2">
                      <p className="text-xs tracking-[0.14em] uppercase text-[#203D31] font-semibold mb-2.5">
                        Key Scope Elements
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm font-medium text-[#142B23]">
                        {service.highlights.map((h, idx) => (
                          <span key={h} className="inline-flex items-center gap-2">
                            <span>{h}</span>
                            {idx < service.highlights.length - 1 && (
                              <span className="text-[#B99A63]" aria-hidden="true">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#242824]/12 space-y-2.5">
                      <p className="text-xs tracking-[0.14em] uppercase text-[#203D31] font-semibold">
                        Homeowner Benefits
                      </p>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2.5 text-[0.96875rem] text-[#242824]/85"
                          >
                            <Check
                              className="w-4 h-4 text-[#203D31] shrink-0 mt-1.5"
                              aria-hidden="true"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          navigate('/about-contact', {
                            service: service.title,
                            sectionId: 'estimate-form',
                          })
                        }
                        className="min-h-[46px] inline-flex items-center gap-2.5 px-6 py-3 bg-[#142B23] hover:bg-[#203D31] text-white text-sm font-semibold rounded-[3px] transition-colors"
                      >
                        <span>Request an Estimate for {service.shortTitle}</span>
                        <ArrowRight className="w-4 h-4 text-[#B99A63]" aria-hidden="true" />
                      </button>
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white border-t border-[#242824]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-14">
            <p className="text-xs tracking-[0.2em] uppercase text-[#203D31] font-semibold mb-3">
              How Every Project Unfolds
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] leading-[1.1] text-[#142B23] mb-4">
              Our Five-Phase Craftsmanship Process
            </h2>
            <p className="text-base sm:text-lg text-[#242824]/80 leading-relaxed">
              Predictable communication and methodical site execution ensure your finished grounds match the clarity of the original design plan.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {SERVICE_PROCESS_STEPS.map((item, idx) => (
              <Reveal
                key={item.step}
                delay={idx * 0.06}
                className="p-6 bg-[#F6F4ED] border border-[#242824]/10 rounded-[4px] flex flex-col"
              >
                <span className="font-serif text-3xl text-[#B99A63] tabular-nums mb-3">
                  {item.step}
                </span>
                <h3 className="font-serif text-2xl text-[#142B23] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.65] text-[#242824]/85">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Tailored Property Estimates"
        headline="Ready to Discuss Your Landscape Scope?"
        description="Whether planning a phased multi-year estate transformation or a focused patio and garden upgrade, start with an on-site consultation."
        buttonLabel="Request a Free Estimate"
        onAction={() => navigate('/about-contact', { sectionId: 'estimate-form' })}
        secondaryButton={{
          label: 'Explore Portfolio Gallery',
          onClick: () => navigate('/our-work'),
        }}
      />
    </div>
  );
}
