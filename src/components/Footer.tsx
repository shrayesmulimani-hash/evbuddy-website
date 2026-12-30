import { Zap } from 'lucide-react';
import type { EVSegment } from '@/data/vehicles';

interface FooterProps {
  onNavigateHome: () => void;
  onNavigateSearch: (segment?: 'ALL' | EVSegment, brand?: string) => void;
  onNavigateNews: () => void;
  onNavigateCharging: () => void;
}

export function Footer({
  onNavigateHome,
  onNavigateSearch,
  onNavigateNews,
  onNavigateCharging,
}: FooterProps) {
  return (
    <footer className="bg-[#0F172A] text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-white cursor-pointer"
            >
              <Zap className="w-5 h-5 text-[#38BDF8] fill-[#0EA5E9]" aria-hidden="true" />
              <span className="font-display text-xl font-bold tracking-tight">
                EVBuddy<span className="text-[#38BDF8]">.in</span>
              </span>
            </button>
            <p className="mt-4 text-sm text-slate-400 max-w-md leading-relaxed">
              Independent Indian electric vehicle discovery and specification catalog covering 2-wheelers, 3-wheelers, brand-wise 4-wheelers, and EV charging points.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Explore Segments</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSearch('ALL')}
                  className="text-slate-400 hover:text-[#7DD3FC] transition-colors cursor-pointer"
                >
                  All Electric Vehicles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSearch('2W')}
                  className="text-slate-400 hover:text-[#7DD3FC] transition-colors cursor-pointer"
                >
                  Electric 2-Wheelers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSearch('3W')}
                  className="text-slate-400 hover:text-[#7DD3FC] transition-colors cursor-pointer"
                >
                  Electric 3-Wheelers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSearch('4W', 'ALL')}
                  className="text-slate-400 hover:text-[#7DD3FC] transition-colors cursor-pointer"
                >
                  4W Brands Directory
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Portal</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onNavigateNews}
                  className="text-slate-400 hover:text-[#7DD3FC] transition-colors cursor-pointer"
                >
                  Latest EV News
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateCharging}
                  className="text-slate-400 hover:text-[#7DD3FC] transition-colors cursor-pointer"
                >
                  Charging Map
                </button>
              </li>
              <li>
                <span className="text-slate-500">editorial@evbuddy.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} EVBuddy.in. All rights reserved.</p>
          <p>
            Prices shown are indicative Ex-showroom India figures. Verify current state EV incentives with authorized dealers.
          </p>
        </div>
      </div>
    </footer>
  );
}
