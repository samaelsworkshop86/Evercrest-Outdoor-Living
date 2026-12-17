import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check, X } from 'lucide-react';
import { SITE_ASSETS, type AssetKey } from '../data/assets';
import type { PortfolioProject } from '../data/portfolio';

interface LightboxProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrevProject: () => void;
  onNextProject: () => void;
  onRequestEstimate: (project: PortfolioProject) => void;
  currentIndex: number;
  totalCount: number;
}

export function Lightbox({
  project,
  onClose,
  onPrevProject,
  onNextProject,
  onRequestEstimate,
  currentIndex,
  totalCount,
}: LightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [activeAssetKey, setActiveAssetKey] = useState<AssetKey | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (project) {
      setActiveAssetKey(project.assetKey);
    }
  }, [project]);

  useEffect(() => {
    if (!project) {
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
      return;
    }

    if (!returnFocusRef.current && document.activeElement instanceof HTMLElement) {
      returnFocusRef.current = document.activeElement;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusFrame = window.requestAnimationFrame(() => {
      const closeButton = dialogRef.current?.querySelector<HTMLElement>(
        'button[aria-label="Close project presentation"]',
      );
      (closeButton ?? dialogRef.current)?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onPrevProject();
      } else if (e.key === 'ArrowRight') {
        onNextProject();
      } else if (e.key === 'Tab') {
        const focusable = Array.from(
          dialogRef.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ) ?? [],
        ).filter((element) => element.getClientRects().length > 0);

        if (focusable.length === 0) {
          e.preventDefault();
          dialogRef.current?.focus();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onPrevProject, onNextProject]);

  if (!project) return null;

  const photoKeys: AssetKey[] = [project.assetKey, ...project.additionalAssetKeys];
  const currentKey = activeAssetKey && photoKeys.includes(activeAssetKey) ? activeAssetKey : project.assetKey;
  const currentAsset = SITE_ASSETS[currentKey];

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (delta > 55) {
      onPrevProject();
    } else if (delta < -55) {
      onNextProject();
    }
    setTouchStartX(null);
  };

  return (
    <AnimatePresence>
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-project-title"
        tabIndex={-1}
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[70] bg-[#0c1a15]/90 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full max-w-6xl bg-[#F6F4ED] text-[#242824] rounded-[4px] overflow-hidden shadow-2xl border border-[#B99A63]/30 my-auto max-h-[92vh] flex flex-col"
        >
          <div className="relative z-20 flex items-start sm:items-center justify-between gap-3 px-4 sm:px-7 py-3 sm:py-3.5 bg-[#142B23] text-[#F6F4ED] border-b border-white/10 shrink-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 min-w-0 flex-1 text-xs tracking-[0.1em] uppercase pt-1 sm:pt-0">
              <span className="text-[#B99A63] font-semibold tabular-nums whitespace-nowrap shrink-0">
                {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="shrink-0">·</span>
              <span className="text-[#F6F4ED]/95 leading-snug break-words">{project.category}</span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={onPrevProject}
                aria-label="Previous project"
                className="w-10 h-10 inline-flex items-center justify-center rounded-[3px] border border-white/25 hover:border-[#B99A63] hover:text-[#B99A63] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onNextProject}
                aria-label="Next project"
                className="w-10 h-10 inline-flex items-center justify-center rounded-[3px] border border-white/25 hover:border-[#B99A63] hover:text-[#B99A63] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project presentation"
                className="w-11 h-11 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-[3px] bg-[#B99A63] text-[#142B23] hover:bg-[#c8aa74] font-semibold shadow-sm transition-colors ml-0.5 sm:ml-1"
              >
                <X className="w-5 h-5 stroke-[2.25]" />
              </button>
            </div>
          </div>

          <div className="overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 bg-[#142B23] flex flex-col">
              <div className="relative aspect-[16/11] w-full overflow-hidden">
                <img
                  src={currentAsset.src}
                  alt={currentAsset.alt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${currentAsset.cropClass ?? ''}`}
                />
              </div>

              <div className="p-4 bg-[#10231c] border-t border-white/10">
                <p className="text-xs tracking-[0.12em] uppercase text-[#B99A63] mb-2.5">
                  Related Demonstration Views ({photoKeys.length})
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {photoKeys.map((key, idx) => {
                    const thumb = SITE_ASSETS[key];
                    const selected = key === currentKey;
                    return (
                      <button
                        key={`${key}-${idx}`}
                        type="button"
                        onClick={() => setActiveAssetKey(key)}
                        aria-label={`View photo ${idx + 1} for ${project.title}`}
                        className={`relative aspect-[16/10] overflow-hidden rounded-[3px] border-2 transition-all ${
                          selected
                            ? 'border-[#B99A63] ring-1 ring-[#B99A63]'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={thumb.src}
                          alt={thumb.alt}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${thumb.cropClass ?? ''}`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[#203D31] font-semibold">
                    {project.category} · Demonstration Content
                  </p>
                  <h2
                    id="lightbox-project-title"
                    className="font-serif text-3xl sm:text-[2.125rem] leading-tight text-[#142B23] mt-1.5"
                  >
                    {project.title}
                  </h2>
                </div>

                <p className="text-[1rem] leading-[1.68] text-[#242824]/90">
                  {project.fullDescription}
                </p>

                <div className="pt-4 border-t border-[#242824]/12">
                  <h3 className="font-serif text-xl text-[#142B23] mb-3">
                    Work Performed
                  </h3>
                  <ul className="space-y-2">
                    {project.workPerformed.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#242824]/90">
                        <Check className="w-4 h-4 text-[#203D31] shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#242824]/12">
                  <h3 className="font-serif text-xl text-[#142B23] mb-3">
                    Design Details
                  </h3>
                  <dl className="space-y-2 text-sm">
                    {project.designDetails.map((detail) => (
                      <div
                        key={detail.label}
                        className="flex flex-col sm:flex-row sm:justify-between gap-0.5 py-1.5 border-b border-[#242824]/8 last:border-b-0"
                      >
                        <dt className="text-[#242824]/70 font-medium">{detail.label}</dt>
                        <dd className="text-[#142B23] font-semibold">{detail.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="pt-4 border-t border-[#242824]/12 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => onRequestEstimate(project)}
                  className="flex-1 min-h-[46px] px-5 py-3 bg-[#142B23] hover:bg-[#203D31] text-white text-sm font-semibold rounded-[3px] transition-colors"
                >
                  Plan a Similar Project
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[46px] px-5 py-3 border border-[#242824]/25 hover:border-[#142B23] text-[#242824] text-sm font-semibold rounded-[3px] transition-colors"
                >
                  Back to Gallery
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
