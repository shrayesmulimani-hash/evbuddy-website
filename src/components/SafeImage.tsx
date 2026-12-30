import { useEffect, useState } from 'react';
import { Bike, CarFront, Truck, Zap } from 'lucide-react';
import type { EVSegment } from '@/data/vehicles';

interface SafeImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  focalPosition?: string;
  zoom?: number;
  filter?: string;
  flipX?: boolean;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
  brand?: string;
  model?: string;
  angleLabel?: string;
  segment?: EVSegment;
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  focalPosition = '50% 50%',
  zoom = 1,
  filter,
  flipX = false,
  loading = 'lazy',
  fallbackTitle,
  brand,
  model,
  angleLabel,
  segment,
}: SafeImageProps) {
  // 0 = try primary src (/images/[brand-folder]/...), 1 = try fallbackSrc, 2 = render Brand + Model plate
  const [stage, setStage] = useState<0 | 1 | 2>(src ? 0 : fallbackSrc ? 1 : 2);

  useEffect(() => {
    setStage(src ? 0 : fallbackSrc ? 1 : 2);
  }, [src, fallbackSrc]);

  const activeUrl = stage === 0 ? src : stage === 1 ? fallbackSrc : '';
  const usingFallbackPhoto = stage === 1;

  if (stage === 2 || !activeUrl) {
    const SegmentIcon = segment === '2W' ? Bike : segment === '3W' ? Truck : CarFront;
    const displayModel = model || fallbackTitle || alt;

    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F0F9FF] via-white to-[#E0F2FE] border border-[#E0F2FE] p-5 text-center select-none overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(#7DD3FC 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="relative z-10 flex flex-col items-center max-w-[90%]">
          <div className="w-11 h-11 rounded-xl bg-white border border-[#BAE6FD] shadow-sm flex items-center justify-center text-[#0284C7] mb-2.5">
            {segment ? (
              <SegmentIcon className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Zap className="w-5 h-5" strokeWidth={1.75} />
            )}
          </div>

          {brand && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#0284C7] text-white text-[10px] font-semibold tracking-wide uppercase">
              {brand}
            </span>
          )}
          <span className="mt-1.5 text-sm font-bold text-[#0F172A] leading-tight line-clamp-2">
            {displayModel}
          </span>
          {angleLabel && (
            <span className="mt-1 text-[11px] font-medium text-[#0369A1]">
              {angleLabel} View
            </span>
          )}
        </div>
      </div>
    );
  }

  const transforms: string[] = [];
  if (usingFallbackPhoto) {
    if (flipX) transforms.push('scaleX(-1)');
    if (zoom !== 1) transforms.push(`scale(${zoom})`);
  }

  return (
    <div className={`relative overflow-hidden bg-[#F0F9FF] ${className}`}>
      <img
        src={activeUrl}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => {
          if (stage === 0 && fallbackSrc) {
            setStage(1);
          } else {
            setStage(2);
          }
        }}
        className="w-full h-full object-cover transition-transform duration-300 ease-out"
        style={{
          objectPosition: usingFallbackPhoto ? focalPosition : '50% 50%',
          transform: transforms.length > 0 ? transforms.join(' ') : undefined,
          filter: filter || undefined,
        }}
      />
    </div>
  );
}
