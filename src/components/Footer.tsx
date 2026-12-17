import { useState, useEffect } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { NAV_ITEMS } from '../data/navigation';
import { FEATURED_HOME_SERVICES } from '../data/services';
import { SITE_ASSETS } from '../data/assets';
import { useRouter } from '../utils/router';

export function Footer() {
  const { navigate } = useRouter();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPrivacyOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <footer className="bg-[#142B23] text-[#F6F4ED] border-t border-[#B99A63]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-3.5 group"
            >
              <img
                src={SITE_ASSETS.logo.src}
                alt={SITE_ASSETS.logo.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-12 h-12 object-cover rounded-[3px] border border-[#B99A63]/40"
              />
              <div>
                <p className="font-serif text-2xl tracking-[0.12em] text-white uppercase leading-none">
                  Evercrest
                </p>
                <p className="text-[0.6875rem] tracking-[0.26em] text-[#B99A63] uppercase mt-1">
                  Outdoor Living
                </p>
              </div>
            </a>
            <p className="font-serif italic text-xl text-[#B99A63]">
              {COMPANY_INFO.tagline}
            </p>
            <p className="text-sm text-[#F6F4ED]/75 leading-relaxed max-w-sm">
              {COMPANY_INFO.demoNotice}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-serif text-xl text-white tracking-wide">Explore</h2>
            <ul className="space-y-2.5 text-[0.9375rem]">
              {NAV_ITEMS.map((item) => (
                <li key={item.route}>
                  <a
                    href={`#${item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.route);
                    }}
                    className="text-[#F6F4ED]/80 hover:text-[#B99A63] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-serif text-xl text-white tracking-wide">Services</h2>
            <ul className="space-y-2.5 text-[0.9375rem]">
              {FEATURED_HOME_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#/services`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/services');
                    }}
                    className="text-[#F6F4ED]/80 hover:text-[#B99A63] transition-colors inline-block py-0.5"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-serif text-xl text-white tracking-wide">
              Demo Studio Contact
            </h2>
            <ul className="space-y-3 text-sm text-[#F6F4ED]/85">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#B99A63] shrink-0 mt-1" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.contact.phoneHref}
                  className="hover:text-[#B99A63] transition-colors"
                >
                  {COMPANY_INFO.contact.phoneLabel}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#B99A63] shrink-0 mt-1" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.contact.emailHref}
                  className="hover:text-[#B99A63] transition-colors break-all"
                >
                  {COMPANY_INFO.contact.emailLabel}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B99A63] shrink-0 mt-1" aria-hidden="true" />
                <span>{COMPANY_INFO.contact.addressLabel}</span>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-xs tracking-[0.08em] uppercase text-[#849780] mb-2">
                Social Channels (Demo Placeholders)
              </p>
              <div className="flex flex-wrap gap-3">
                {COMPANY_INFO.socialPlaceholders.map((soc) => (
                  <button
                    key={soc.platform}
                    type="button"
                    onClick={() =>
                      setSocialNotice(
                        `${soc.platform} placeholder: Connect your live ${soc.platform} profile URL here when deploying.`
                      )
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#F6F4ED]/85 hover:text-[#B99A63] border-b border-white/20 hover:border-[#B99A63] pb-0.5 transition-colors"
                  >
                    <span>{soc.platform}</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                ))}
              </div>
              {socialNotice && (
                <p
                  role="status"
                  className="mt-2.5 text-xs text-[#B99A63] bg-[#203D31] px-3 py-2 rounded-[3px] border border-[#B99A63]/30"
                >
                  {socialNotice}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F6F4ED]/65">
          <p>
            © {new Date().getFullYear()} Evercrest Outdoor Living — Fictional Demonstration Showcase. All contact &amp; project entries are illustrative placeholders.
          </p>
          <div className="flex items-center gap-6 shrink-0">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="text-[#F6F4ED]/80 hover:text-[#B99A63] underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </button>
            <a
              href="#/about-contact#estimate-form"
              onClick={(e) => {
                e.preventDefault();
                navigate('/about-contact', { sectionId: 'estimate-form' });
              }}
              className="text-[#F6F4ED]/80 hover:text-[#B99A63] underline underline-offset-4 transition-colors"
            >
              Request Estimate
            </a>
          </div>
        </div>
      </div>

      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="bg-[#F6F4ED] text-[#242824] max-w-xl w-full rounded-[4px] border border-[#203D31]/20 shadow-2xl p-6 sm:p-8 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#242824]/15 pb-4">
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#203D31] font-semibold">
                  Demonstration Notice
                </p>
                <h3 id="privacy-modal-title" className="font-serif text-3xl text-[#142B23] mt-1">
                  Privacy Policy
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="w-10 h-10 inline-flex items-center justify-center rounded-[3px] text-[#242824] hover:bg-[#203D31]/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#242824]/90">
              <p>
                <strong>Static Demonstration Environment:</strong> Evercrest Outdoor Living is a fictional landscaping and hardscaping demonstration website. No server backend, database, or external analytics tracker is connected to this site.
              </p>
              <p>
                <strong>Estimate Form Data:</strong> Any information entered into the estimate form—including optional attached photos—stays strictly within your browser session for preview and validation testing. Nothing is transmitted or stored externally.
              </p>
              <p>
                <strong>Before Live Deployment:</strong> Replace the demonstration contact details, configure a real form endpoint or CRM integration, and publish your organization’s legal privacy terms prior to accepting live client inquiries.
              </p>
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-5 py-2.5 text-sm font-semibold bg-[#142B23] text-white hover:bg-[#203D31] rounded-[3px] transition-colors"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
