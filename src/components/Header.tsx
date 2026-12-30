import { useState } from 'react';
import { Menu, Search, X, Zap } from 'lucide-react';
import type { EVSegment } from '@/data/vehicles';

export type AppView = 'home' | 'search' | 'detail' | 'news' | 'charging';

interface HeaderProps {
  activeView: AppView;
  activeSegment: 'ALL' | EVSegment;
  onNavigateHome: () => void;
  onNavigateSearch: (segment?: 'ALL' | EVSegment) => void;
  onNavigateNews: () => void;
  onNavigateCharging: () => void;
  onOpenSearchModal: () => void;
}

export function Header({
  activeView,
  activeSegment,
  onNavigateHome,
  onNavigateSearch,
  onNavigateNews,
  onNavigateCharging,
  onOpenSearchModal,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    label: string;
    isActive: boolean;
    onClick: () => void;
  }[] = [
    {
      label: 'Home',
      isActive: activeView === 'home',
      onClick: onNavigateHome,
    },
    {
      label: 'Find EVs',
      isActive: activeView === 'search' && activeSegment === 'ALL',
      onClick: () => onNavigateSearch('ALL'),
    },
    {
      label: '2-Wheelers',
      isActive: activeView === 'search' && activeSegment === '2W',
      onClick: () => onNavigateSearch('2W'),
    },
    {
      label: '3-Wheelers',
      isActive: activeView === 'search' && activeSegment === '3W',
      onClick: () => onNavigateSearch('3W'),
    },
    {
      label: '4-Wheelers',
      isActive: activeView === 'search' && activeSegment === '4W',
      onClick: () => onNavigateSearch('4W'),
    },
    {
      label: 'EV News',
      isActive: activeView === 'news',
      onClick: onNavigateNews,
    },
    {
      label: 'Charging Map',
      isActive: activeView === 'charging',
      onClick: onNavigateCharging,
    },
  ];

  const handleNavSelect = (fn: () => void) => {
    setMobileMenuOpen(false);
    fn();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#BAE6FD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavSelect(onNavigateHome)}
          className="flex items-center gap-1.5 text-[#0F172A] hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] rounded-md py-1"
          aria-label="EVBuddy.in Home"
        >
          <Zap className="w-5 h-5 text-[#0284C7] fill-[#0EA5E9] shrink-0" aria-hidden="true" />
          <span className="font-display text-xl font-bold tracking-tight">
            EVBuddy<span className="text-[#0284C7]">.in</span>
          </span>
        </button>

        {/* Zone 2: Single-line Primary Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] rounded-sm ${
                item.isActive ? 'text-[#0284C7] font-semibold' : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {item.label}
              {item.isActive && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0284C7] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: Prominent Amber/Orange Pill Search EVs Button + Mobile Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearchModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-[#F59E0B] to-[#EA580C] hover:from-[#D97706] hover:to-[#C2410C] rounded-full shadow-[0_6px_18px_rgba(234,88,12,0.32)] hover:shadow-[0_10px_24px_rgba(234,88,12,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
          >
            <Search className="w-4 h-4 shrink-0 stroke-[2.5]" aria-hidden="true" />
            <span className="hidden sm:inline">Search EVs</span>
            <span className="sm:hidden">Search</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#BAE6FD] text-[#0F172A] hover:bg-[#F0F9FF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#E0F2FE] bg-white px-4 py-3 shadow-sm"
        >
          <div className="flex flex-col divide-y divide-[#F0F9FF]">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavSelect(item.onClick)}
                className={`text-left py-3 px-2 text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                  item.isActive ? 'text-[#0284C7] font-semibold' : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <span>{item.label}</span>
                {item.isActive && (
                  <span className="text-[11px] font-semibold text-[#0284C7]">Active</span>
                )}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
