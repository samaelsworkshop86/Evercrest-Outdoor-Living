import { Hero } from '../components/Hero';
import { Gallery } from '../components/Gallery';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { CTASection } from '../components/CTASection';
import { Reveal } from '../components/ParallaxSection';
import { GALLERY_BEFORE_AFTERS } from '../data/portfolio';
import { useRouter } from '../utils/router';

export function GalleryPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <Hero
        assetKey="stonePath"
        eyebrow="Demonstration Portfolio"
        headline="Our Work & Outdoor Transformations."
        supportingText="Explore fifteen curated demonstration studies spanning terraced stonework, perennial gardens, custom pergolas, water features, turf renovations, and dusk lighting."
        primaryCta={{
          label: 'Request a Free Estimate',
          onClick: () => navigate('/about-contact', { sectionId: 'estimate-form' }),
        }}
        secondaryCta={{
          label: 'View Capabilities',
          onClick: () => navigate('/services'),
        }}
      />

      <section className="py-16 lg:py-24 bg-[#F6F4ED]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-3xl mb-12">
            <p className="text-xs tracking-[0.18em] uppercase text-[#203D31] font-semibold mb-2">
              Curated Concept Showcase
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.1] text-[#142B23] mb-3">
              Filter by Landscaping Discipline
            </h2>
            <p className="text-base text-[#242824]/80 leading-relaxed">
              Select any photograph to open an expanded presentation with scope notes, design materials, and additional views. All entries below are clearly marked demonstration studies.
            </p>
          </Reveal>

          <Gallery />
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white border-t border-[#242824]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <Reveal className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#203D31] font-semibold mb-3">
              Interactive Comparisons
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.1] text-[#142B23] mb-3">
              Before &amp; After Demonstration Studies
            </h2>
            <p className="text-base text-[#242824]/80 leading-relaxed">
              Slide across each comparison frame using mouse, touch, or keyboard arrow keys to inspect site preparation alongside completed outdoor concepts.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {GALLERY_BEFORE_AFTERS.map((pair, idx) => (
              <Reveal key={pair.id} delay={idx * 0.08}>
                <BeforeAfterSlider pair={pair} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Inspired by These Concepts?"
        headline="Let's Design Your Property's Next Chapter."
        description="Tell us which stone textures, garden moods, or outdoor living features caught your eye and request a tailored property estimate."
        buttonLabel="Start Your Estimate"
        onAction={() => navigate('/about-contact', { sectionId: 'estimate-form' })}
        secondaryButton={{
          label: 'Explore Services',
          onClick: () => navigate('/services'),
        }}
      />
    </div>
  );
}
