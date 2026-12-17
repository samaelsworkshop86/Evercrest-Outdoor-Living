import { ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../data/services';
import { AssetImage } from './AssetImage';

interface ServiceCardProps {
  service: ServiceItem;
  onLearnMore: (service: ServiceItem) => void;
}

export function ServiceCard({ service, onLearnMore }: ServiceCardProps) {
  return (
    <article className="group bg-white border border-[#242824]/10 rounded-[4px] overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(20,43,35,0.09)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <AssetImage
          assetKey={service.assetKey}
          className="w-full h-full"
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
      </div>

      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div className="flex items-baseline gap-2.5 text-xs tracking-[0.14em] uppercase text-[#203D31] font-semibold mb-2">
          <span className="tabular-nums text-[#B99A63]">{service.number}</span>
          <span aria-hidden="true">·</span>
          <span>Core Discipline</span>
        </div>

        <h3 className="font-serif text-[1.625rem] leading-snug text-[#142B23] mb-3">
          {service.title}
        </h3>

        <p className="text-[1rem] leading-[1.65] text-[#242824]/85 flex-1">
          {service.summary}
        </p>

        <div className="pt-5 mt-5 border-t border-[#242824]/10">
          <button
            type="button"
            onClick={() => onLearnMore(service)}
            className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-[#142B23] group-hover:text-[#B99A63] transition-colors py-1"
          >
            <span>Learn More</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
