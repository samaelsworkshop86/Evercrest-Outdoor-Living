import { useState } from 'react';
import { Leaf } from 'lucide-react';
import { SITE_ASSETS, type AssetKey } from '../data/assets';

interface AssetImageProps {
  assetKey: AssetKey;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  altOverride?: string;
}

export function AssetImage({
  assetKey,
  className = '',
  imgClassName = '',
  priority = false,
  altOverride,
}: AssetImageProps) {
  const [hasError, setHasError] = useState(false);
  const asset = SITE_ASSETS[assetKey];
  const alt = altOverride || asset.alt;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#142B23] text-[#F6F4ED] p-6 text-center ${className}`}
      >
        <Leaf className="w-7 h-7 text-[#B99A63] mb-2" aria-hidden="true" />
        <span className="font-serif text-lg tracking-wide">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#142B23]/10 ${className}`}>
      <img
        src={asset.src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${asset.cropClass ?? ''} ${imgClassName}`}
      />
    </div>
  );
}
