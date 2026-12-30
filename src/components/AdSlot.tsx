interface AdSlotProps {
  slotLabel?: string;
  format?: 'leaderboard' | 'inline';
  className?: string;
}

export function AdSlot({
  slotLabel = 'Advertisement Slot — Google AdSense Ready',
  format = 'leaderboard',
  className = '',
}: AdSlotProps) {
  const heightClass = format === 'leaderboard' ? 'min-h-[90px] sm:min-h-[104px]' : 'min-h-[120px]';

  return (
    <aside
      aria-label="Advertisement placeholder"
      className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div
        className={`w-full ${heightClass} border border-dashed border-[#BAE6FD] bg-[#F0F9FF] rounded-xl flex flex-col items-center justify-center px-6 py-4 text-center`}
      >
        <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#0284C7]">
          Advertisement
        </span>
        <p className="text-xs text-[#475569] mt-1">
          {slotLabel}
        </p>
        <p className="text-[11px] font-mono text-[#64748B] mt-0.5 tabular-nums">
          {format === 'leaderboard' ? 'Responsive Banner · 970×90 / 728×90 / 320×100' : 'In-feed Slot · Responsive'}
        </p>
      </div>
    </aside>
  );
}
