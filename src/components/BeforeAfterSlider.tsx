import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SITE_ASSETS } from '../data/assets';
import type { BeforeAfterPair } from '../data/portfolio';

interface BeforeAfterSliderProps {
  pair: BeforeAfterPair;
}

export function BeforeAfterSlider({ pair }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const beforeAsset = SITE_ASSETS[pair.beforeAssetKey];
  const afterAsset = SITE_ASSETS[pair.afterAssetKey];

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(5, Math.min(95, rawPct));
    setPosition(Math.round(clamped * 10) / 10);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setIsDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(5, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(95, p + 4));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#203D31] font-semibold">
            Interactive Demonstration Comparison
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#142B23] mt-1">
            {pair.title}
          </h3>
        </div>
        <p className="text-xs text-[#242824]/70 tabular-nums">
          Drag slider or use arrow keys ({Math.round(position)}% split)
        </p>
      </div>

      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-[4px] overflow-hidden select-none touch-none cursor-ew-resize border border-[#242824]/15 bg-[#142B23] shadow-sm"
      >
        <img
          src={afterAsset.src}
          alt={afterAsset.alt}
          loading="lazy"
          draggable={false}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover ${afterAsset.cropClass ?? ''}`}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeAsset.src}
            alt={beforeAsset.alt}
            loading="lazy"
            draggable={false}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${beforeAsset.cropClass ?? ''}`}
          />
        </div>

        <div
          className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1 bg-[#142B23]/88 text-[#F6F4ED] text-xs font-medium tracking-wide rounded-[2px] pointer-events-none"
        >
          {pair.beforeLabel}
        </div>
        <div
          className="absolute top-3 right-3 sm:top-4 sm:right-4 px-3 py-1 bg-[#142B23]/88 text-[#B99A63] text-xs font-medium tracking-wide rounded-[2px] pointer-events-none"
        >
          {pair.afterLabel}
        </div>

        <div
          style={{ left: `${position}%` }}
          className="absolute top-0 bottom-0 w-[2px] bg-[#B99A63] -translate-x-1/2 pointer-events-none shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        />

        <button
          type="button"
          role="slider"
          aria-label={`Before and after comparison handle for ${pair.title}`}
          aria-valuemin={5}
          aria-valuemax={95}
          aria-valuenow={Math.round(position)}
          onKeyDown={handleKeyDown}
          style={{ left: `${position}%` }}
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#142B23] text-[#B99A63] border-2 border-[#B99A63] shadow-lg flex items-center justify-center focus-visible:ring-4 focus-visible:ring-[#B99A63]/50"
        >
          <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <p className="text-sm text-[#242824]/80 leading-relaxed">{pair.caption}</p>
    </div>
  );
}
