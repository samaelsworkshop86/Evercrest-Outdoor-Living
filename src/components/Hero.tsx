import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SITE_ASSETS, type AssetKey } from '../data/assets';

interface HeroProps {
  assetKey: AssetKey;
  headline: string;
  headlineBreak?: string;
  supportingText: string;
  taglineFooter?: string;
  primaryCta?: {
    label: string;
    onClick: () => void;
  };
  secondaryCta?: {
    label: string;
    onClick: () => void;
  };
  fullScreen?: boolean;
  eyebrow?: string;
  scrollTargetId?: string;
}

export function Hero({
  assetKey,
  headline,
  headlineBreak,
  supportingText,
  taglineFooter,
  primaryCta,
  secondaryCta,
  fullScreen = false,
  eyebrow,
  scrollTargetId,
}: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const asset = SITE_ASSETS[assetKey];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const handleScrollDown = () => {
    if (!scrollTargetId) return;
    const el = document.getElementById(scrollTargetId);
    el?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section
      ref={containerRef}
      className={`relative w-full overflow-hidden bg-[#142B23] flex flex-col justify-center ${
        fullScreen
          ? 'h-[72svh] min-h-[520px] max-h-[760px] pt-24 pb-16'
          : 'h-[58svh] min-h-[560px] max-h-[600px] pt-24 pb-10'
      }`}
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxY }}
        className="absolute inset-0 -top-10 -bottom-10 pointer-events-none"
      >
        <img
          src={asset.src}
          alt={asset.alt}
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${asset.cropClass ?? ''}`}
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0d1f19]/88 via-[#142B23]/58 to-[#142B23]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0d1f19]/70 via-transparent to-[#142B23]/40"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-8 md:py-12">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          {eyebrow && (
            <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#B99A63] font-semibold mb-4">
              {eyebrow}
            </p>
          )}

          <h1 className={`font-serif font-normal text-white leading-[1.04] tracking-[-0.01em] ${fullScreen ? 'text-[clamp(2.65rem,5.5vw,4.75rem)]' : 'text-[clamp(2.35rem,4vw,3.5rem)]'}`}>
            {headline}
            {headlineBreak && (
              <>
                <br />
                {headlineBreak}
              </>
            )}
          </h1>

          <div className="w-16 h-[2px] bg-[#B99A63] my-6" aria-hidden="true" />

          <p className="text-lg sm:text-[1.1875rem] text-[#F6F4ED]/95 leading-[1.65] max-w-xl font-normal">
            {supportingText}
          </p>

          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {primaryCta && (
                <button
                  type="button"
                  onClick={primaryCta.onClick}
                  className="min-h-[48px] px-7 py-3.5 text-[0.9375rem] font-semibold tracking-[0.02em] text-[#142B23] bg-[#B99A63] hover:bg-[#c8aa74] rounded-[3px] shadow-md transition-colors duration-200 whitespace-nowrap"
                >
                  {primaryCta.label}
                </button>
              )}
              {secondaryCta && (
                <button
                  type="button"
                  onClick={secondaryCta.onClick}
                  className="min-h-[48px] px-7 py-3.5 text-[0.9375rem] font-semibold tracking-[0.02em] text-white border border-white/85 bg-[#142B23]/35 hover:bg-white/15 rounded-[3px] transition-colors duration-200 whitespace-nowrap"
                >
                  {secondaryCta.label}
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>

      {(taglineFooter || scrollTargetId) && (
        <div className="relative md:absolute md:bottom-7 left-0 right-0 z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 flex items-center justify-between gap-4 mt-4 md:mt-0">
          {taglineFooter ? (
            <p className="font-serif text-base sm:text-lg text-[#F6F4ED]/90 tracking-[0.03em]">
              {taglineFooter}
            </p>
          ) : (
            <span />
          )}

          {scrollTargetId && (
            <button
              type="button"
              onClick={handleScrollDown}
              aria-label="Scroll to featured services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#F6F4ED]/85 hover:text-[#B99A63] transition-colors py-2"
            >
              <span className="hidden sm:inline">Scroll</span>
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ChevronDown className="w-4 h-4 text-[#B99A63]" />
              </motion.span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
