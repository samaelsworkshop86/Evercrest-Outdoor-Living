import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, type PageRoute } from '../data/navigation';
import { SITE_ASSETS } from '../data/assets';
import { useRouter } from '../utils/router';

export function Navbar() {
  const { route, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  const handleNavClick = (target: PageRoute) => {
    setMobileOpen(false);
    navigate(target);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#142B23] shadow-[0_6px_28px_rgba(10,22,18,0.28)] border-b border-[#B99A63]/20'
          : 'bg-[#142B23]/92 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[74px] flex items-center justify-between gap-8">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('/');
          }}
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A63] rounded-sm"
          aria-label="Evercrest Outdoor Living — Home"
        >
          <img
            src={SITE_ASSETS.logo.src}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-9 h-9 md:w-10 md:h-10 object-cover rounded-[2px] border border-[#B99A63]/40 shrink-0"
          />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg md:text-[1.375rem] tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0">
              Evercrest
            </span>
            <span className="text-[0.625rem] tracking-[0.26em] text-[#B99A63] uppercase whitespace-nowrap shrink-0 mt-0.5">
              Outdoor Living
            </span>
          </div>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = route === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[0.9375rem] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive ? 'text-[#B99A63]' : 'text-[#F6F4ED]/90 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'nav-active-underline'}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#B99A63]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#/about-contact#estimate-form"
            onClick={(e) => {
              e.preventDefault();
              navigate('/about-contact', { sectionId: 'estimate-form' });
            }}
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-[0.8125rem] font-semibold tracking-[0.04em] text-[#142B23] bg-[#B99A63] hover:bg-[#c8aa74] rounded-[3px] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Free Estimate
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F6F4ED] hover:text-[#B99A63] border border-white/15 rounded-[3px] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#142B23] border-t border-white/10 shadow-xl"
          >
            <nav aria-label="Mobile Navigation" className="px-5 py-5 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = route === item.route;
                return (
                  <a
                    key={item.route}
                    href={`#${item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.route);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[44px] px-3 py-2.5 flex items-center justify-between text-base font-medium rounded-[3px] transition-colors ${
                      isActive
                        ? 'bg-[#203D31] text-[#B99A63]'
                        : 'text-[#F6F4ED] hover:bg-[#203D31]/60'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-6 h-[2px] bg-[#B99A63]" aria-hidden="true" />}
                  </a>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/10">
                <a
                  href="#/about-contact#estimate-form"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    navigate('/about-contact', { sectionId: 'estimate-form' });
                  }}
                  className="w-full min-h-[44px] inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#142B23] bg-[#B99A63] hover:bg-[#c8aa74] rounded-[3px] transition-colors"
                >
                  Request a Free Estimate
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
