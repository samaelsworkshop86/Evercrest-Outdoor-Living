import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Hero } from '../components/Hero';
import { Reveal } from '../components/ParallaxSection';
import { ServiceCard } from '../components/ServiceCard';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ProjectCard } from '../components/ProjectCard';
import { CTASection } from '../components/CTASection';
import { Lightbox } from '../components/Lightbox';
import { FEATURED_HOME_SERVICES } from '../data/services';
import { COMPANY_INFO, WHY_CHOOSE_PILLARS } from '../data/company';
import { HOME_BEFORE_AFTER, PORTFOLIO_PROJECTS } from '../data/portfolio';
import { useRouter } from '../utils/router';

export function HomePage() {
  const { navigate } = useRouter();
  const featuredProjects = useMemo(
    () => PORTFOLIO_PROJECTS.filter((p) => p.featuredOnHome),
    []
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const selectedIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return featuredProjects.findIndex((p) => p.id === selectedProjectId);
  }, [featuredProjects, selectedProjectId]);

  const selectedProject = selectedIndex >= 0 ? featuredProjects[selectedIndex] : null;

  return (
    <div>
      <Hero
        assetKey="heroTerraced"
        headline="Your Outdoors."
        headlineBreak="Reimagined."
        supportingText="Thoughtfully designed landscapes. Exceptional craftsmanship. Outdoor spaces made to inspire."
        taglineFooter={COMPANY_INFO.tagline}
        fullScreen
        scrollTargetId="featured-services"
        primaryCta={{
          label: 'Explore Our Services',
          onClick: () => navigate('/services'),
        }}
        secondaryCta={{
          label: 'Request a Free Estimate',
          onClick: () => navigate('/about-contact', { sectionId: 'estimate-form' }),
        }}
      />

      <section id="featured-services" className="py-20 lg:py-28 bg-[#F6F4ED]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#203D31] font-semibold mb-3">
                Core Disciplines
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.25rem)] leading-[1.1] text-[#142B23]">
                Crafted Outdoor Environments from Soil to Stone
              </h2>
            </div>
            <p className="text-base text-[#242824]/80 max-w-md leading-relaxed">
              Six integrated landscaping and architectural hardscaping services tailored to elevate residential grounds across every season.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {FEATURED_HOME_SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.05}>
                <ServiceCard
                  service={service}
                  onLearnMore={() => navigate('/services')}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-white border-y border-[#242824]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal>
            <BeforeAfterSlider pair={HOME_BEFORE_AFTER} />
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[#203D31] text-[#F6F4ED]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-14">
            <p className="text-xs tracking-[0.2em] uppercase text-[#B99A63] font-semibold mb-3">
              The Evercrest Standard
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.25rem)] leading-[1.1] text-white mb-4">
              Why Homeowners Choose Evercrest
            </h2>
            <p className="text-base sm:text-lg text-[#F6F4ED]/85 leading-relaxed">
              Lasting outdoor architecture depends on honest materials, disciplined site preparation, and calm attention to how each detail meets the eye.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.number}
                delay={idx * 0.05}
                className="pt-6 border-t border-[#B99A63]/35"
              >
                <p className="font-serif text-2xl text-[#B99A63] tabular-nums mb-2">
                  {pillar.number}.
                </p>
                <h3 className="font-serif text-2xl text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-[0.96875rem] leading-[1.7] text-[#F6F4ED]/85">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[#F6F4ED]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#203D31] font-semibold mb-3">
                Featured Demonstration Portfolio
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.25rem)] leading-[1.1] text-[#142B23]">
                Selected Outdoor Concept Studies
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('/our-work')}
              className="inline-flex items-center gap-2 self-start md:self-auto text-[0.9375rem] font-semibold text-[#142B23] hover:text-[#203D31] border-b border-[#142B23] hover:border-[#B99A63] pb-1 transition-colors whitespace-nowrap"
            >
              <span>Explore All 15 Gallery Works</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.06}>
                <ProjectCard
                  project={project}
                  variant="featured"
                  onSelect={(p) => setSelectedProjectId(p.id)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline="Let's Create Something Beautiful."
        description="Share your property vision and explore how tailored landscape design, natural stone masonry, and botanical craft can transform how you live outdoors."
        buttonLabel="Start Your Project"
        onAction={() => navigate('/about-contact', { sectionId: 'estimate-form' })}
        secondaryButton={{
          label: 'View Our Services',
          onClick: () => navigate('/services'),
        }}
      />

      <Lightbox
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onPrevProject={() => {
          if (selectedIndex < 0) return;
          const prev = (selectedIndex - 1 + featuredProjects.length) % featuredProjects.length;
          setSelectedProjectId(featuredProjects[prev].id);
        }}
        onNextProject={() => {
          if (selectedIndex < 0) return;
          const next = (selectedIndex + 1) % featuredProjects.length;
          setSelectedProjectId(featuredProjects[next].id);
        }}
        onRequestEstimate={(proj) => {
          setSelectedProjectId(null);
          navigate('/about-contact', {
            service: proj.category,
            sectionId: 'estimate-form',
          });
        }}
        currentIndex={selectedIndex}
        totalCount={featuredProjects.length}
      />
    </div>
  );
}
