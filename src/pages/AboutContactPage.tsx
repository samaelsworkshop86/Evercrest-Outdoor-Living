import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Hero } from '../components/Hero';
import { AssetImage } from '../components/AssetImage';
import { ContactForm } from '../components/ContactForm';
import { ParallaxSection, Reveal } from '../components/ParallaxSection';
import {
  COMPANY_INFO,
  DEMO_TEAM_PROFILES,
  PROCESS_TIMELINE,
} from '../data/company';
import { useRouter } from '../utils/router';

export function AboutContactPage() {
  const { preselectedService } = useRouter();

  const scrollToForm = () => {
    const el = document.getElementById('estimate-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <Hero
        assetKey="crewPlanting"
        eyebrow="About Evercrest Outdoor Living"
        headline="Built on Craftsmanship."
        headlineBreak="Inspired by Nature."
        supportingText="Our practice unites architectural clarity, honest natural materials, and living botanical craft—guided from initial site walk through final dusk inspection."
        primaryCta={{
          label: 'Request Your Free Estimate',
          onClick: scrollToForm,
        }}
      />

      <section className="py-20 lg:py-28 bg-[#F6F4ED]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <p className="text-xs tracking-[0.2em] uppercase text-[#203D31] font-semibold mb-3">
                Philosophy &amp; Standards
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.5vw,3.1rem)] leading-[1.1] text-[#142B23] mb-5">
                Designing Grounds That Mature With Grace
              </h2>
              <div className="space-y-4 text-[1.0625rem] leading-[1.7] text-[#242824]/90">
                <p>
                  Great outdoor spaces feel effortless because the hard structural work underneath is disciplined. Before a single flagstone is laid or shrub is planted, we examine drainage slopes, soil structure, sun patterns, and how views unfold from inside your home.
                </p>
                <p>
                  Our design approach balances structured masonry with lush, regionally adapted plantings—combining timeless natural stone with multi-season foliage texture so your property feels settled in its setting from day one and grows richer each year.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#242824]/12">
              <div>
                <h3 className="font-serif text-xl text-[#142B23] mb-1.5">
                  Material Integrity
                </h3>
                <p className="text-sm leading-relaxed text-[#242824]/80">
                  Deep compacted aggregate bases, breathable organic soil blends, natural stone, and commercial-grade brass lighting.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#142B23] mb-1.5">
                  Transparent Experience
                </h3>
                <p className="text-sm leading-relaxed text-[#242824]/80">
                  Clear scope documentation, tidy daily job sites, and steady communication from first sketch to final walkthrough.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-5 items-start">
            <Reveal delay={0.05}>
              <ParallaxSection offset={14}>
                <div className="aspect-[4/5] rounded-[4px] overflow-hidden border border-[#242824]/12 shadow-md">
                  <AssetImage assetKey="crewPavers" className="w-full h-full" />
                </div>
              </ParallaxSection>
            </Reveal>
            <Reveal delay={0.12} className="pt-8">
              <ParallaxSection offset={-12}>
                <div className="aspect-[4/5] rounded-[4px] overflow-hidden border border-[#242824]/12 shadow-md">
                  <AssetImage assetKey="crewSod" className="w-full h-full" />
                </div>
              </ParallaxSection>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[#142B23] text-[#F6F4ED]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-14">
            <p className="text-xs tracking-[0.2em] uppercase text-[#B99A63] font-semibold mb-3">
              From Vision to Living Grounds
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.5vw,3.1rem)] leading-[1.1] text-white mb-4">
              Our Five-Stage Process Timeline
            </h2>
            <p className="text-base sm:text-lg text-[#F6F4ED]/85 leading-relaxed">
              Every engagement follows a clear, unhurried progression designed to protect both your budget and long-term craftsmanship quality.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {PROCESS_TIMELINE.map((item, index) => (
              <Reveal
                key={item.step}
                delay={index * 0.08}
                className="relative pt-6 border-t-2 border-[#B99A63]/50 flex flex-col"
              >
                <span className="font-serif text-3xl text-[#B99A63] tabular-nums mb-2">
                  {item.step}
                </span>
                <h3 className="font-serif text-2xl text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs tracking-[0.08em] uppercase text-[#849780] font-semibold mb-3">
                  {item.summary}
                </p>
                <p className="text-sm leading-[1.68] text-[#F6F4ED]/85">
                  {item.details}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-white border-b border-[#242824]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#203D31] font-semibold mb-3">
              Craftsmanship Disciplines · Demonstration Profiles
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.1] text-[#142B23] mb-3">
              Meet the Roles Behind the Craft
            </h2>
            <p className="text-base text-[#242824]/80 leading-relaxed">
              The profiles below are clearly labeled demonstration role descriptions paired with illustrative photography—they do not represent named real-world individuals.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DEMO_TEAM_PROFILES.map((profile, idx) => (
              <Reveal
                key={profile.id}
                delay={idx * 0.06}
                className="bg-[#F6F4ED] border border-[#242824]/10 rounded-[4px] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <AssetImage assetKey={profile.assetKey} className="w-full h-full" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs tracking-[0.12em] uppercase text-[#203D31] font-semibold mb-1">
                    {profile.label}
                  </p>
                  <h3 className="font-serif text-2xl text-[#142B23] mb-1.5">
                    {profile.roleTitle}
                  </h3>
                  <p className="text-xs text-[#242824]/70 font-medium mb-3">
                    {profile.discipline}
                  </p>
                  <p className="text-sm leading-[1.68] text-[#242824]/85">
                    {profile.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="estimate-form" className="py-20 lg:py-28 bg-[#F6F4ED] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#203D31] font-semibold mb-3">
              Consultation &amp; Estimate Request
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.3rem)] leading-[1.08] text-[#142B23] mb-4">
              Ready to Transform Your Outdoor Space?
            </h2>
            <p className="text-lg text-[#242824]/85 leading-relaxed">
              Request Your Free Estimate using the demonstration form below, or inspect the editable studio contact placeholders alongside it.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <ContactForm initialService={preselectedService} />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#142B23] text-[#F6F4ED] rounded-[4px] p-7 space-y-6 border border-[#B99A63]/25">
                <div>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#B99A63] font-semibold mb-1">
                    Editable Demonstration Placeholders
                  </p>
                  <h3 className="font-serif text-2xl text-white">
                    Studio Contact Details
                  </h3>
                </div>

                <p className="text-xs leading-relaxed text-[#F6F4ED]/75 bg-[#203D31] p-3.5 rounded-[3px] border border-white/10">
                  These phone, email, and address details are fictional placeholders. Replace them in <code className="text-[#B99A63]">src/data/company.ts</code> with verified business details before publishing live.
                </p>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#B99A63] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#849780]">Phone (Demo)</p>
                      <a
                        href={COMPANY_INFO.contact.phoneHref}
                        className="font-medium text-white hover:text-[#B99A63] transition-colors"
                      >
                        {COMPANY_INFO.contact.phoneLabel}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#B99A63] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#849780]">Email (Demo)</p>
                      <a
                        href={COMPANY_INFO.contact.emailHref}
                        className="font-medium text-white hover:text-[#B99A63] transition-colors break-all"
                      >
                        {COMPANY_INFO.contact.emailLabel}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#B99A63] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#849780]">Address (Placeholder)</p>
                      <p className="text-[#F6F4ED]/90">{COMPANY_INFO.contact.addressLabel}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#B99A63] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#849780]">Hours (Demo)</p>
                      <p className="text-[#F6F4ED]/90">{COMPANY_INFO.contact.hoursLabel}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
