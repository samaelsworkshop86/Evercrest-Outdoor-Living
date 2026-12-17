import { ArrowRight } from 'lucide-react';
import { Reveal } from './ParallaxSection';

interface CTASectionProps {
  eyebrow?: string;
  headline: string;
  description: string;
  buttonLabel: string;
  onAction: () => void;
  secondaryButton?: {
    label: string;
    onClick: () => void;
  };
}

export function CTASection({
  eyebrow = 'Begin Your Outdoor Plan',
  headline,
  description,
  buttonLabel,
  onAction,
  secondaryButton,
}: CTASectionProps) {
  return (
    <section className="bg-[#142B23] text-[#F6F4ED] py-20 lg:py-24 border-t border-[#B99A63]/20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <p className="text-xs tracking-[0.2em] uppercase text-[#B99A63] font-semibold mb-4">
            {eyebrow}
          </p>
          <h2 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.1] text-white mb-5">
            {headline}
          </h2>
          <p className="text-lg text-[#F6F4ED]/85 max-w-2xl mx-auto leading-relaxed mb-9">
            {description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onAction}
              className="min-h-[48px] inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#B99A63] hover:bg-[#c8aa74] text-[#142B23] font-semibold text-[0.9375rem] rounded-[3px] transition-colors whitespace-nowrap"
            >
              <span>{buttonLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            {secondaryButton && (
              <button
                type="button"
                onClick={secondaryButton.onClick}
                className="min-h-[48px] inline-flex items-center gap-2 px-7 py-3.5 border border-white/75 text-white hover:bg-white/10 font-semibold text-[0.9375rem] rounded-[3px] transition-colors whitespace-nowrap"
              >
                {secondaryButton.label}
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
